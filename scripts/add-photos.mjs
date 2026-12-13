// Puts your photos on listings that have none. Run from the project root:
//   node scripts/add-photos.mjs
// Folders inside scripts/photos: flat, house (also used for villas), plot, office, interior (gallery shots).
import { readdirSync } from "node:fs";
import path from "node:path";
import { config } from "dotenv";
import { neon } from "@neondatabase/serverless";
import { v2 as cloudinary } from "cloudinary";

config({ path: ".env.local", quiet: true });
const sql = neon(process.env.DATABASE_URL);
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const filesIn = (name) => {
  const dir = path.join("scripts/photos", name);
  return readdirSync(dir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort().map((f) => path.join(dir, f));
};

const uploaded = {}; // each file is uploaded only once
const upload = async (file) => {
  if (!uploaded[file]) {
    uploaded[file] = await cloudinary.uploader.upload(file, { folder: "homigo/demo" });
  }
  return uploaded[file];
};

const folderFor = { flat: "flat", pg: "flat", house: "house", villa: "house", plot: "plot", office: "office" };
const interior = filesIn("interior");
const used = {};

const listings = await sql`select p.id, p.title, p.category from properties p
  where p.status = 'active' and not exists (select 1 from property_images i where i.property_id = p.id)
  order by p.title`;

let done = 0;
for (let index = 0; index < listings.length; index++) {
  const listing = listings[index];
  const folder = folderFor[listing.category] ?? "flat";
  const covers = filesIn(folder);
  if (!covers.length) {
    console.log(`Skipped "${listing.title}": no photos in scripts/photos/${folder}`);
    continue;
  }
  used[folder] = (used[folder] ?? 0) + 1;
  const photos = [covers[(used[folder] - 1) % covers.length]];
  if (folder !== "plot" && interior.length) {
    const count = Math.min(3, interior.length);
    for (let i = 0; i < count; i++) photos.push(interior[(index + i) % interior.length]);
  }
  for (let order = 0; order < photos.length; order++) {
    const image = await upload(photos[order]);
    await sql`insert into property_images (property_id, image_url, public_id, "order")
      values (${listing.id}, ${image.secure_url}, ${image.public_id}, ${order})`;
  }
  done++;
}
console.log(`Added photos to ${done} listings.`);
