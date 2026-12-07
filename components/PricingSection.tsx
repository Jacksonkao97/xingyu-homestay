import { PRICE_PER_NIGHT, whatsappUrl } from "@/lib/site";
import {
  CookingPot,
  Flame,
  SquareParking,
  Trees,
  Wifi,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { useMessages, useTranslations } from "next-intl";
import Eyebrow from "./Eyebrow";
import TrackedLink from "./TrackedLink";

const AMENITY_ICONS: Record<string, LucideIcon> = {
  wifi: Wifi,
  kitchen: CookingPot,
  parking: SquareParking,
  air: Wind,
  forest: Trees,
  bbq: Flame,
};

export default function PricingSection() {
  const t = useTranslations("PricingSection");
  const tContact = useTranslations("Contact");
  const amenities = useMessages().PricingSection.amenities;

  return (
    <section id="pricing" className="bg-base-200 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-12 md:items-start md:gap-8">
        <div className="md:col-span-7 md:pr-8">
          <div className="reveal">
            <Eyebrow>{t("eyebrow")}</Eyebrow>
            <h2 className="mt-5 text-3xl md:text-4xl">{t("title")}</h2>
            <p className="text-base-content/70 mt-4 max-w-xl">
              {t("subtitle")}
            </p>
          </div>

          <ul className="reveal mt-10 grid gap-x-8 sm:grid-cols-2">
            {amenities.map(({ icon, label }) => {
              const Icon = AMENITY_ICONS[icon] ?? Trees;
              return (
                <li
                  key={icon}
                  className="border-base-300 flex items-center gap-4 border-b py-4"
                >
                  <Icon
                    className="text-secondary size-5 shrink-0"
                    strokeWidth={1.25}
                    aria-hidden
                  />
                  <span className="text-base-content/85">{label}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="reveal bg-card border-base-300 rounded-box border p-8 md:col-span-5 md:mt-2">
          <p className="text-base-content/70 text-sm">{t("standardRate")}</p>
          <p className="mt-4 flex items-baseline gap-3">
            <span className="font-serif text-5xl">RM {PRICE_PER_NIGHT}</span>
            <span className="text-base-content/60">{t("perNight")}</span>
          </p>
          <hr className="border-base-300 my-7" />
          <TrackedLink
            href={whatsappUrl(tContact("whatsappMessage"))}
            event="contact_whatsapp_click"
            category="contact"
            label="pricing"
            className="btn btn-primary w-full font-medium"
          >
            {t("bookNow")}
          </TrackedLink>
          <p className="text-base-content/60 mt-4 text-xs leading-relaxed">
            {t("disclaimer")}
          </p>
        </div>
      </div>
    </section>
  );
}
