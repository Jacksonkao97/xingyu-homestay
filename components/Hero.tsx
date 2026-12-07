import { whatsappUrl } from "@/lib/site";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Eyebrow from "./Eyebrow";
import TrackedLink from "./TrackedLink";

export default function Hero() {
  const t = useTranslations("Hero");
  const tContact = useTranslations("Contact");

  return (
    <section
      id="home"
      className="relative isolate flex h-[85svh] min-h-[34rem] items-end overflow-hidden md:h-[min(820px,calc(100svh-72px))]"
    >
      <Image
        src="/images/gallery/view.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      {/* Fades from the bottom-left so the text stays readable. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(to top right, rgb(23 21 19 / var(--hero-scrim)) 15%, rgb(23 21 19 / calc(var(--hero-scrim) * 0.45)) 55%, rgb(23 21 19 / 0.08))",
        }}
      />

      <div className="mx-auto w-full max-w-6xl px-6 pb-14 md:pb-20">
        <div className="max-w-2xl">
          <div
            className="hero-fade"
            style={{ "--delay": "0.1s" } as React.CSSProperties}
          >
            <Eyebrow className="text-rice/85">{t("location")}</Eyebrow>
          </div>
          <h1
            className="hero-fade mt-5 text-[1.875rem] leading-[1.18] text-white md:text-5xl"
            style={{ "--delay": "0.2s" } as React.CSSProperties}
          >
            {t("title")}
          </h1>
          <p
            className="hero-fade text-rice/85 mt-5 max-w-xl text-lg leading-relaxed"
            style={{ "--delay": "0.35s" } as React.CSSProperties}
          >
            {t("subtitle")}
          </p>
          <div
            className="hero-fade mt-9 flex flex-col items-center gap-5 sm:flex-row sm:gap-8"
            style={{ "--delay": "0.5s" } as React.CSSProperties}
          >
            <TrackedLink
              href={whatsappUrl(tContact("whatsappMessage"))}
              event="contact_whatsapp_click"
              category="contact"
              label="hero"
              className="btn bg-rice text-ink hover:bg-rice/90 w-full border-0 px-7 font-medium sm:w-auto"
            >
              {t("cta")}
            </TrackedLink>
            <a
              href="#gallery"
              className="group text-rice decoration-rice/50 hover:decoration-rice underline underline-offset-[6px] transition-colors"
            >
              {t("secondaryCta")}{" "}
              <span
                aria-hidden
                className="inline-block transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
