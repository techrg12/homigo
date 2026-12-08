import type { Metadata } from "next";
import StaticPage from "@/components/site/static-page";
import { PhoneIcon, PinIcon } from "@/components/ui/icons";
import CustomButton from "@/components/ui/customButton";

export const metadata: Metadata = {
  title: "Contact | Homigo",
};

// UI only. Wire the form to a contactAction (save to DB or send an email).
export default function ContactPage() {
  return (
    <StaticPage
      eyebrow="Contact"
      title="We’re here to help."
      intro="Questions about a listing, your account or getting verified? Send us a message and we’ll reply within a working day."
    >
      <div className="flex flex-wrap items-start gap-6">
        <form className="flex min-w-0 flex-[999_1_380px] flex-col gap-4 rounded-card bg-white p-6">
          <div className="flex flex-wrap gap-3">
            <label className="flex flex-[1_1_200px] flex-col gap-2 text-sm font-semibold">
              Name
              <input type="text" name="name" placeholder="Full name" className="field-input" />
            </label>
            <label className="flex flex-[1_1_200px] flex-col gap-2 text-sm font-semibold">
              Email
              <input type="email" name="email" placeholder="you@example.com" className="field-input" />
            </label>
          </div>
          <label className="flex flex-col gap-2 text-sm font-semibold">
            Topic
            <select name="topic" className="field-input">
              <option>A listing</option>
              <option>My account</option>
              <option>Owner verification</option>
              <option>Report a problem</option>
              <option>Something else</option>
            </select>
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold">
            Message
            <textarea name="message" rows={5} placeholder="How can we help?" className="field-input resize-y" />
          </label>
          <CustomButton
            type="submit"
            className="min-h-14 cursor-pointer rounded-field bg-brand font-extrabold text-white transition hover:bg-brand-dark"
          >
            Send message
          </CustomButton>
        </form>

        <aside className="flex min-w-0 flex-[1_1_260px] flex-col gap-4">
          <div className="flex flex-col gap-4 rounded-card bg-forest p-6 text-white">
            <div className="flex items-start gap-3">
              <span className="flex size-10 flex-none items-center justify-center rounded-full bg-amber text-forest">
                <PhoneIcon size={18} />
              </span>
              <span className="flex flex-col">
                <span className="text-sm text-pale">Phone</span>
                <span className="font-bold">+91 98765 43210</span>
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex size-10 flex-none items-center justify-center rounded-full bg-amber font-bold text-forest">@</span>
              <span className="flex flex-col">
                <span className="text-sm text-pale">Email</span>
                <span className="font-bold">support@homigo.in</span>
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex size-10 flex-none items-center justify-center rounded-full bg-amber text-forest">
                <PinIcon size={18} />
              </span>
              <span className="flex flex-col">
                <span className="text-sm text-pale">Office</span>
                <span className="font-bold">3rd Floor, Baner Road, Pune 411045</span>
              </span>
            </div>
          </div>
          <div className="rounded-card bg-white p-5 text-sm text-muted">Mon–Sat, 10 am – 7 pm IST</div>
        </aside>
      </div>
    </StaticPage>
  );
}
