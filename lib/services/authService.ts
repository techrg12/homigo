import { db } from "@/db";
import { users } from "@/db/schemas";
import { eq } from "drizzle-orm";

export const isPhoneTaken = async (phone: string) => {
  const [existingUser] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.phone, phone))
    .limit(1);

  if (existingUser) {
    throw new Error("PHONE_EXIST");
  }
};
