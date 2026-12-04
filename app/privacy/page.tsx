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
      intro="How we collect, use and protect your information. Last updated: [DATE]."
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
        <p>[List any service providers you use, e.g. hosting, email and image storage.]</p>
      </ProseSection>
      <ProseSection heading="Cookies">
        <p>We use a session cookie to keep you logged in. [Mention analytics cookies here if you add them.]</p>
      </ProseSection>
      <ProseSection heading="Your choices">
        <p>You can update your details from your profile, or delete your account at any time from the profile page.</p>
      </ProseSection>
      <ProseSection heading="Contact">
        <p>Questions about this policy: [SUPPORT EMAIL].</p>
      </ProseSection>
    </StaticPage>
  );
}
