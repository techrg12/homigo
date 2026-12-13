// Deletes listings permanently, with their photos, saves and enquiries (rows in the database).
//   node scripts/delete-listings.mjs        → only shows what would be deleted
//   node scripts/delete-listings.mjs --yes  → deletes them
import { config } from "dotenv";
import { neon } from "@neondatabase/serverless";

config({ path: ".env.local", quiet: true });
const sql = neon(process.env.DATABASE_URL);

const listings = await sql`select title, city, status from properties order by city, title`;
listings.forEach((l) => console.log(`- ${l.title} (${l.city}, ${l.status})`));

if (!process.argv.includes("--yes")) {
  console.log(`\n${listings.length} listings found. Nothing deleted. Run again with --yes to delete them all.`);
} else {
  const deleted = await sql`delete from properties returning id`;
  console.log(`\nDeleted ${deleted.length} listings.`);
}
