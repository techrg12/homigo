import type { Metadata } from "next";
import StaticPage, { ProseSection } from "@/components/site/static-page";

export const metadata: Metadata = {
  title: "Privacy Policy | Homigo",
};

// Template only — have the final text reviewed by a lawyer before going live.
export default function PrivacyPage() {
  return (
    <StaticPage
      eyebrow="Legal"
      title="Privacy Policy"
      intro="How we collect, use and protect your information. Last updated: 1 December 2026."
    >
      <ProseSection heading="What we collect">
        <p>Account details you give us: name, email address, phone number and password (stored hashed, never in plain text).</p>
        <p>Listing details owners add: property information, photos, price and location.</p>
        <p>Enquiries you send to owners, including your name, phone number and message.</p>
      </ProseSection>
      <ProseSection heading="How we use it">
        <p>To run your account, show listings, pass your enquiries to owners and keep the platform safe from spam and fraud.</p>
        <p>We do not sell your personal information.</p>
      </ProseSection>
      <ProseSection heading="Who can see your details">
        <p>When you send an enquiry, the owner of that property sees your name, phone number and message.</p>
        <p>We use trusted service providers to run Homigo: Vercel for hosting, Neon for our database and Cloudinary for property photos. They only get the data they need to do their job.</p>
      </ProseSection>
      <ProseSection heading="Cookies">
        <p>We use a session cookie to keep you logged in.</p>
      </ProseSection>
      <ProseSection heading="Your choices">
        <p>You can update your details from your profile, or delete your account at any time from the profile page.</p>
      </ProseSection>
      <ProseSection heading="Contact">
        <p>Homigo is a demo project built to show how a property listing site works.</p>
      </ProseSection>
    </StaticPage>
  );
}
