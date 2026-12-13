import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import { getSettings } from "@/lib/data/settings";

export const metadata: Metadata = {
  title: "Contact | Mel's Lux Hairs",
  description:
    "Contact Mel's Lux Hairs for orders, texture advice, shipping questions, and support.",
};

export default async function ContactPage() {
  const settings = await getSettings();
  return (
    <PageShell>
      <PageHero
        eyebrow="Help"
        title="Contact"
        description="Questions about texture, lace, shipping, or an order? Send a note — we’re here for you."
      />

      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-14 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-10 lg:py-20">
        <div>
          <h2 className="font-heading text-3xl font-medium text-cocoa">
            Reach Mel&apos;s team
          </h2>
          <div className="mt-8 space-y-6 text-[1rem] font-light text-cocoa-muted">
            <p>
              <span className="block text-[0.7rem] font-medium uppercase tracking-[0.16em] text-champagne-deep">
                Email
              </span>
              <a
                href={`mailto:${settings.email}`}
                className="mt-2 inline-block text-cocoa transition-opacity hover:opacity-70"
              >
                {settings.email}
              </a>
            </p>
            <p>
              <span className="block text-[0.7rem] font-medium uppercase tracking-[0.16em] text-champagne-deep">
                WhatsApp
              </span>
              <span className="mt-2 block text-cocoa">{settings.whatsappDisplay}</span>
            </p>
            <p>
              <span className="block text-[0.7rem] font-medium uppercase tracking-[0.16em] text-champagne-deep">
                Based in
              </span>
              <span className="mt-2 block text-cocoa">Cameroon</span>
            </p>
          </div>
        </div>

        <ContactForm />
      </section>
    </PageShell>
  );
}
