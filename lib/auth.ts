import { db } from "@/db"
import {betterAuth} from "better-auth"
import { drizzleAdapter } from "better-auth/adapters/drizzle"
import * as schema from "@/db/schemas"
import { nextCookies } from "better-auth/next-js"
import { emailOTP } from "better-auth/plugins"

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
    usePlural: true
  }),
  emailAndPassword: {
      enabled: true,
      // Email OTP verification is off for now. Set both flags back to true to turn it on.
      // requireEmailVerification: true
      requireEmailVerification: false
  },
  user: {
    additionalFields:{
        first_name: {
            type: "string",
            required: true
        },
        last_name: {
            type: "string",
            required: true
        },
        phone: {
            type: "string",
            required: false,
            unique: true
        },
        role: {
            type: "string",
            defaultValue: "user",
            input: false
        }  
    },
    
  },
  advanced: {
    database: {
        generateId: "uuid"
    }
  },
  plugins: [
    emailOTP({
        otpLength: 6,
        expiresIn: 600,
        // sendVerificationOnSignUp: true,
        sendVerificationOnSignUp: false,
        overrideDefaultEmailVerification: true,
        async sendVerificationOTP({ email, otp, type }) {
      if (process.env.EMAIL_PROVIDER !== "resend") {
        console.log(`📧 OTP for ${email} (${type}): ${otp}`);
        return;
      }
      // Step 4 mein Resend yahan lagega
    },

    }),
    nextCookies()

]  //add in last everytime
})