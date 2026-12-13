import type { Metadata } from "next";
import StaticPage, { ProseSection } from "@/components/site/static-page";

export const metadata: Metadata = {
  title: "Terms of Use | Homigo",
};

// Template only — have the final text reviewed by a lawyer before going live.
export default function TermsPage() {
  return (
    <StaticPage
      eyebrow="Legal"
      title="Terms of Use"
      intro="The rules for using Homigo. By creating an account you agree to these terms. Last updated: 1 December 2026."
    >
      <ProseSection heading="Your account">
        <p>Give accurate details and keep your password safe. You’re responsible for activity on your account.</p>
      </ProseSection>
      <ProseSection heading="Listing a property">
        <p>Only list properties you own or are authorised to sell or rent. Photos, price and details must be accurate.</p>
        <p>We may remove listings that are misleading, duplicated or break the law.</p>
      </ProseSection>
      <ProseSection heading="Contacting owners">
        <p>Use enquiries only to ask about a property. Spam, harassment or misuse of contact details is not allowed.</p>
      </ProseSection>
      <ProseSection heading="Our role">
        <p>Homigo connects buyers, tenants and owners. Any deal is between you and the other party — check documents before paying anything.</p>
      </ProseSection>
      <ProseSection heading="Ending your account">
        <p>You can delete your account at any time. We may suspend accounts that break these terms.</p>
      </ProseSection>
      <ProseSection heading="Contact">
        <p>Homigo is a demo project built to show how a property listing site works.</p>
      </ProseSection>
    </StaticPage>
  );
}
