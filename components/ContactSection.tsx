import {
  formatPhone,
  MAILBOX,
  MAP_EMBED_URL,
  MAP_URL,
  WHATSAPP_NUMBER,
  whatsappUrl,
} from "@/lib/site";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import Eyebrow from "./Eyebrow";
import TrackedLink from "./TrackedLink";

export default function ContactSection() {
  const t = useTranslations("Contact");

  const methods = [
    {
      key: "whatsapp",
      label: t("whatsapp"),
      value: formatPhone(WHATSAPP_NUMBER),
      href: whatsappUrl(t("whatsappMessage")),
      event: "contact_whatsapp_click",
    },
    {
      key: "email",
      label: t("email"),
      value: MAILBOX,
      href: `mailto:${MAILBOX}`,
      event: "contact_email_click",
    },
  ];

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-2 md:gap-16">
        <div className="reveal">
          <Eyebrow>{t("ready")}</Eyebrow>
          <h2 className="mt-5 text-3xl md:text-4xl">{t("getInTouch")}</h2>
          <p className="text-base-content/70 mt-4 max-w-md">{t("subtitle")}</p>

          <ul className="border-base-300 divide-base-300 mt-10 divide-y border-y">
            {methods.map(({ key, label, value, href, event }) => (
              <li key={key}>
                <TrackedLink
                  href={href}
                  event={event}
                  category="contact"
                  label="contact_section"
                  className="group flex items-end justify-between gap-5 py-5"
                >
                  <span className="min-w-0">
                    <span className="text-base-content/60 block text-xs tracking-[0.14em] uppercase">
                      {label}
                    </span>
                    <span className="mt-1.5 block truncate text-lg">
                      {value}
                    </span>
                  </span>
                  <ArrowRight
                    className="text-base-content/40 group-hover:text-secondary size-5 shrink-0 transition duration-300 group-hover:translate-x-1"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                </TrackedLink>
              </li>
            ))}
            <li className="py-5">
              <span className="text-base-content/60 block text-xs tracking-[0.14em] uppercase">
                {t("addressLabel")}
              </span>
              <span className="mt-1.5 block text-lg">{t("address")}</span>
              <TrackedLink
                href={MAP_URL}
                event="contact_map_click"
                category="contact"
                label="open_map"
                className="group/map text-secondary decoration-secondary/0 hover:decoration-secondary mt-2 inline-flex items-center gap-1 text-sm underline underline-offset-4 transition-colors"
              >
                {t("openMap")}
                <ArrowUpRight
                  className="size-4 transition-transform duration-300 group-hover/map:translate-x-0.5 group-hover/map:-translate-y-0.5"
                  strokeWidth={1.5}
                  aria-hidden
                />
              </TrackedLink>
            </li>
          </ul>
        </div>

        <div className="reveal border-base-300 bg-card rounded-box relative aspect-[4/3] overflow-hidden border md:aspect-auto md:min-h-[26rem]">
          <iframe
            src={MAP_EMBED_URL}
            title={t("mapTitle")}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="map-embed absolute inset-0 size-full border-0"
          />
        </div>
      </div>
    </section>
  );
}
