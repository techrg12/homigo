"use client";

import { CheckIcon } from "@/components/ui/icons";
import { amenityOptions, categories } from "@/lib/constants";
import { propertiesSchema } from "@/lib/schemas/propertiesSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  PropertyFormData,
  PropertyFormInput,
  PropertyFormProps,
} from "../type/propertyTypes";
import { getUploadSignature } from "@/actions/uploadActions";
import { useState } from "react";
import Link from "next/link";
import { updatePropertyAction } from "@/actions/updatePropertyAction";
import { createPropertyAction } from "@/actions/createPropertyAction";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import CustomButton from "@/components/ui/customButton";

const chip =
  "cursor-pointer rounded-full border-[1.5px] border-line bg-white px-4 py-2.5 text-sm font-semibold transition has-checked:border-brand has-checked:bg-mint";

export default function PropertyForm({
  mode,
  propertyId = "",
  initial = {},
}: PropertyFormProps) {
  const isEdit = mode === "edit";
  const router = useRouter();

  const [photos, setPhotos] = useState<File[]>([]);
  const [preview, setPreview] = useState<string[]>([]);
  const [photoError, setPhotoError] = useState("");
  const [replacePhotos, setReplacePhotos] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<PropertyFormInput, unknown, PropertyFormData>({
    mode: "onChange",
    resolver: zodResolver(propertiesSchema),
    defaultValues: {
      listingType: "sale",
      category: "flat",
      amenities: [],
      negotiable: false,
      status: "active",
      ...initial,
    },
  });

  const onSubmit = async (data: PropertyFormData) => {
    if (!isEdit && photos.length === 0) {
      setPhotoError("Add at least one photo");
      return;
    }

    let images;
    try {
      images = await Promise.all(photos.map(uploadPhoto));
    } catch (e) {
      setPhotoError(
        e instanceof Error
          ? e.message
          : "Photo upload failed. Please try again.",
      );
      return;
    }

    try {
      const res = isEdit
        ? await updatePropertyAction(propertyId, { ...data, images }, replacePhotos)
        : await createPropertyAction({ ...data, images });
      if (res.success === false) {
        toast.error(res.message ?? "Please fix the errors and try again");
        if ("errors" in res && res.errors?.images) setPhotoError(res.errors.images[0]);
        return;
      }
      toast.success(res.message);
      router.push("/owner");
      router.refresh();
    } catch {
      setPhotoError("Photo upload failed. Please try again.");
    }
  };

  const uploadPhoto = async (file: File) => {
    const sig = await getUploadSignature();
    if (!sig.success) {
      throw new Error(sig.message);
    }
    const { signature, apiKey, folder, timestamp } = sig;

    const body = new FormData();
    body.append("file", file);
    body.append("api_key", apiKey);
    body.append("timestamp", String(timestamp));
    body.append("signature", signature);
    body.append("folder", folder);

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
      {
        method: "POST",
        body,
      },
    );
    if (!res.ok) {
      throw new Error("Upload failed");
    }
    const data = await res.json();
    return {
      image_url: data.secure_url,
      public_id: data.public_id,
    };
  };

  return (
    <>
      <form
        className="flex min-w-0 flex-[999_1_600px] flex-col gap-6"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-[44px]">
            {isEdit ? "Edit listing" : "Post your property"}
          </h1>
          <p className="text-muted">
            {isEdit
              ? "Changes go live as soon as you save."
              : "Free forever. Buyers and tenants contact you directly — no brokers."}
          </p>
        </div>

        <section className="flex flex-col gap-4 rounded-card bg-white p-6">
          <h2 className="font-display text-2xl font-extrabold">1. Basics</h2>
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-2 text-sm font-semibold">I want to</legend>
            <div className="flex flex-wrap gap-2">
              <label className={chip}>
                <input
                  type="radio"
                  {...register("listingType")}
                  value="sale"
                  className="sr-only"
                />
                Sell
              </label>
              <label className={chip}>
                <input
                  type="radio"
                  {...register("listingType")}
                  value="rent"
                  className="sr-only"
                />
                Rent out
              </label>
              {errors.listingType && (
                <p className="err">{errors.listingType?.message}</p>
              )}
            </div>
          </fieldset>
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-2 text-sm font-semibold">
              Property type
            </legend>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <label key={c.id} className={chip}>
                  <input
                    type="radio"
                    {...register("category")}
                    value={c.id}
                    className="sr-only"
                  />
                  {c.label}
                </label>
              ))}
            </div>
            {errors.category && (
              <p className="err">{errors.category?.message}</p>
            )}
          </fieldset>
          <label className="flex flex-col gap-2 text-sm font-semibold">
            Listing title
            <input
              type="text"
              {...register("title")}
              placeholder="e.g. 2 BHK Flat, Skyline Residency"
              className="field-input"
            />
            {errors.title && <p className="err">{errors.title?.message}</p>}
          </label>
        </section>

        <section className="flex flex-col gap-4 rounded-card bg-white p-6">
          <h2 className="font-display text-2xl font-extrabold">2. Location</h2>
          <div className="flex flex-wrap gap-3">
            <label className="flex flex-[1_1_200px] flex-col gap-2 text-sm font-semibold">
              City
              <input
                type="text"
                {...register("city")}
                placeholder="Pune"
                className="field-input"
              />
              {errors.city && <p className="err">{errors.city?.message}</p>}
            </label>
            <label className="flex flex-[1_1_200px] flex-col gap-2 text-sm font-semibold">
              Locality
              <input
                type="text"
                {...register("locality")}
                placeholder="Baner"
                className="field-input"
              />
              {errors.locality && (
                <p className="err">{errors.locality?.message}</p>
              )}
            </label>
          </div>
          <div className="flex flex-wrap gap-3">
            <label className="flex flex-[3_1_280px] flex-col gap-2 text-sm font-semibold">
              Address
              <input
                type="text"
                {...register("address")}
                placeholder="Building, street"
                className="field-input"
              />
              {errors.address && (
                <p className="err">{errors.address?.message}</p>
              )}
            </label>
            <label className="flex flex-[1_1_140px] flex-col gap-2 text-sm font-semibold">
              Pincode
              <input
                type="text"
                inputMode="numeric"
                {...register("pincode")}
                placeholder="411045"
                className="field-input"
              />
              {errors.pincode && (
                <p className="err">{errors.pincode?.message}</p>
              )}
            </label>
          </div>
        </section>

        <section className="flex flex-col gap-4 rounded-card bg-white p-6">
          <h2 className="font-display text-2xl font-extrabold">3. Details</h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            <label className="flex flex-col gap-2 text-sm font-semibold">
              Bedrooms
              <input
                type="number"
                min={0}
                {...register("bedrooms")}
                placeholder="2"
                className="field-input"
              />
              {errors.bedrooms && (
                <p className="err">{errors.bedrooms?.message}</p>
              )}
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold">
              Bathrooms
              <input
                type="number"
                min={0}
                {...register("bathrooms")}
                placeholder="2"
                className="field-input"
              />
              {errors.bathrooms && (
                <p className="err">{errors.bathrooms?.message}</p>
              )}
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold">
              Carpet area (sqft)
              <input
                type="number"
                min={0}
                {...register("area")}
                placeholder="1050"
                className="field-input"
              />
              {errors.area && <p className="err">{errors.area?.message}</p>}
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold">
              Floor
              <input
                type="text"
                {...register("floor")}
                placeholder="7 of 14"
                className="field-input"
              />
              {errors.floor && <p className="err">{errors.floor?.message}</p>}
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold">
              Facing
              <select
                {...register("facing")}
                className="field-input"
              >
                {["East", "West", "North", "South"].map((f) => (
                  <option key={f}>{f}</option>
                ))}
              </select>
              {errors.facing && <p className="err">{errors.facing?.message}</p>}
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold">
              Furnishing
              <select
                {...register("furnishing")}
                className="field-input"
              >
                <option value="">Not applicable</option>
                {["Unfurnished", "Semi-furnished", "Furnished", "Fully furnished"].map(
                  (f) => (
                    <option key={f}>{f}</option>
                  ),
                )}
              </select>
              {errors.furnishing && (
                <p className="err">{errors.furnishing?.message}</p>
              )}
            </label>
          </div>
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-2 text-sm font-semibold">Amenities</legend>
            <div className="flex flex-wrap gap-2">
              {amenityOptions.map((a) => (
                <label key={a} className={chip}>
                  <input
                    type="checkbox"
                    {...register("amenities")}
                    value={a}
                    className="sr-only"
                  />
                  {a}
                </label>
              ))}
            </div>
            {errors.amenities && (
              <p className="err">{errors.amenities?.message}</p>
            )}
          </fieldset>
          <label className="flex flex-col gap-2 text-sm font-semibold">
            Description
            <textarea
              {...register("description")}
              rows={5}
              placeholder="What makes this home special? Light, views, nearby schools, metro…"
              className="field-input resize-y"
            />
            {errors.description && (
              <p className="err">{errors.description?.message}</p>
            )}
          </label>
        </section>

        <section className="flex flex-col gap-4 rounded-card bg-white p-6">
          <h2 className="font-display text-2xl font-extrabold">4. Price</h2>
          <div className="flex flex-wrap gap-3">
            <label className="flex flex-[1_1_220px] flex-col gap-2 text-sm font-semibold">
              Expected price / monthly rent
              <span className="flex overflow-hidden rounded-field border-[1.5px] border-line bg-white focus-within:border-brand focus-within:shadow-[0_0_0_4px_var(--color-mint)]">
                <span className="bg-sand px-3.5 py-3.5 font-bold text-muted">
                  ₹
                </span>
                <input
                  type="number"
                  min={0}
                  {...register("price")}
                  placeholder="8500000"
                  className="min-w-0 flex-1 px-4 py-3.5 text-base font-medium outline-none"
                />
              </span>
              {errors.price && <p className="err">{errors.price?.message}</p>}
            </label>
            <label className="flex flex-[1_1_220px] flex-col gap-2 text-sm font-semibold">
              Available from
              <input
                type="date"
                {...register("availableFrom")}
                className="field-input"
              />
              {errors.availableFrom && (
                <p className="err">{errors.availableFrom?.message}</p>
              )}
            </label>
          </div>
          <label className="flex min-h-8 items-center gap-2.5 text-sm">
            <input
              type="checkbox"
              {...register("negotiable")}
              className="size-4.5 accent-brand"
            />
            Price is negotiable
          </label>
          {errors.negotiable && (
            <p className="err">{errors.negotiable?.message}</p>
          )}
        </section>

        <section className="flex flex-col gap-4 rounded-card bg-white p-6">
          <h2 className="font-display text-2xl font-extrabold">5. Photos</h2>
          <label className="flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-line bg-sand px-6 py-10 text-center transition hover:border-brand">
            <input
              type="file"
              accept="image/jpeg,image/png"
              multiple
              className="sr-only"
              onChange={(e) => {
                const files = Array.from(e.target.files ?? []);
                const allPhotos = [...photos, ...files]

                const wrongType = files.find(
                  (f) => !["image/jpeg", "image/png"].includes(f.type),
                );
                if (wrongType) {
                  setPhotoError(`${wrongType.name} is not a JPG or PNG`);
                  return;
                }

                const tooBig = files.find((f) => f.size > 5 * 1024 * 1024);
                if (tooBig) {
                  setPhotoError(`${tooBig.name} is larger than 5 MB`);
                  return;
                }

                if (allPhotos.length > 10) {
                  setPhotoError("You can upload up to 10 photos");
                  return;
                }

                setPhotoError(""); // sab theek hai to purana error hata do
                setPhotos(allPhotos);
                preview.forEach((url) => URL.revokeObjectURL(url));
                setPreview([...preview, ...files.map((file) => URL.createObjectURL(file))]);
              }}
            />
            <span className="flex size-12 items-center justify-center rounded-full bg-mint text-brand">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
              </svg>
            </span>
            <span className="font-bold">Click to upload photos</span>
            <span className="text-sm text-muted">
              JPG or PNG, up to 5 MB each. First photo becomes the cover.
            </span>
            {photoError && <p className="err">{photoError}</p>}
          </label>

          {isEdit && (
            <label className="flex min-h-8 items-center gap-2.5 text-sm">
              <input
                type="checkbox"
                checked={replacePhotos}
                onChange={(e) => setReplacePhotos(e.target.checked)}
                className="size-4.5 accent-brand"
              />
              Remove the old photos when I upload new ones
            </label>
          )}

          {preview.length > 0 && (
            <div className="grid grid-cols-3 gap-3 md:grid-cols-4">
              {preview.map((url, i) => (
                <div
                  key={url}
                  className="relative aspect-square overflow-hidden rounded-xl bg-sand"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={url}
                    alt={`Photo ${i + 1}`}
                    className="size-full object-cover"
                  />
                  {i === 0 && (
                    <span className="absolute top-2 left-2 rounded-full bg-brand px-2 py-0.5 text-xs font-bold text-white">
                      Cover
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        <div className="flex flex-wrap justify-end gap-3">
          {isEdit ? (
            <Link href="/owner" className="flex min-h-14 items-center rounded-field border-[1.5px] border-ink px-6 font-bold">
              Cancel
            </Link>
          ) : (
            <CustomButton
              type="button"
              disabled={isSubmitting}
              onClick={() => {
                setValue("status", "draft");
                handleSubmit(onSubmit)();
              }}
              className="min-h-14 cursor-pointer rounded-field border-[1.5px] border-ink px-6 font-bold"
            >
              Save as draft
            </CustomButton>
          )}
          <CustomButton
            type="submit"
            onClick={() => {
              if (!isEdit) setValue("status", "active");
            }}
            className="min-h-14 cursor-pointer rounded-field bg-brand px-8 text-base font-extrabold text-white transition hover:bg-brand-dark"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Saving..." : isEdit ? "Save changes" : "Publish listing"}
          </CustomButton>
        </div>
      </form>

      <aside className="flex min-w-0 flex-[1_1_300px] flex-col gap-4 lg:sticky lg:top-24">
        <div className="flex flex-col gap-4 rounded-card bg-forest p-6 text-white">
          <h2 className="font-display text-2xl font-extrabold">
            Tips for a faster deal
          </h2>
          <ul className="flex flex-col gap-3">
            {[
              "Add at least 5 bright, well-lit photos",
              "Mention distance to metro, schools and markets",
              "Price close to similar homes in your locality",
              "Reply to enquiries within a day",
            ].map((tip) => (
              <li
                key={tip}
                className="flex items-start gap-3 text-[15px] text-pale"
              >
                <span className="mt-0.5 flex size-6 flex-none items-center justify-center rounded-full bg-amber text-forest">
                  <CheckIcon size={14} strokeWidth={3} />
                </span>
                {tip}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-2 rounded-card bg-white p-5">
          <span className="font-bold">Need help?</span>
          <span className="text-sm text-muted">
            Our team can verify your listing and get you the “Owner verified”
            badge.
          </span>
        </div>
      </aside>
    </>
  );
}
