"use server";

import { auth } from "@/lib/auth";
import { cloudinary } from "@/lib/cloudinary";
import { headers } from "next/headers";

export const getUploadSignature = async () => {
  const session = await auth.api.getSession({
      headers: await headers(),
    });
  
    if (!session || session.user.role !== "owner") {
      return { success: false as const, message: "You are not authorized to complete this action" };
    }

  const timestamp = Math.round(Date.now()/1000);
  const folder = "homigo/properties";

  const signature = cloudinary.utils.api_sign_request(
    { timestamp, folder },
    process.env.CLOUDINARY_API_SECRET!,
  );
  return {
    success: true as const,
    signature,
    timestamp,
    folder,
    apiKey: process.env.CLOUDINARY_API_KEY!,
  };
};
