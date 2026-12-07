import Eyebrow from "@/components/Eyebrow";
import { SECTIONS } from "@/lib/site";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import Link from "next/link";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Sitemap");
  return { title: t("title") };
}

export default function SitemapPage() {
  const t = useTranslations("Sitemap");
  const tNav = useTranslations("Navigation");
  const tFooter = useTranslations("Footer");

  const groups = [
    {
      heading: t("mainNav"),
      links: SECTIONS.map((id) => ({
        href: id === "home" ? "/" : `/#${id}`,
        title: tNav(id),
        description: t(`descriptions.${id}`),
      })),
    },
    {
      heading: t("legalInfo"),
      links: (["privacy", "terms"] as const).map((id) => ({
        href: `/${id}`,
        title: tFooter(id),
        description: t(`descriptions.${id}`),
      })),
    },
  ];

  return (
    <main className="mx-auto max-w-6xl px-6 pt-16 pb-24 md:pt-24 md:pb-32">
      <Eyebrow>{t("eyebrow")}</Eyebrow>
      <h1 className="mt-5 text-4xl md:text-5xl">{t("title")}</h1>
      <p className="text-base-content/70 mt-4 max-w-md">{t("intro")}</p>

      <div className="mt-14 grid gap-14 md:grid-cols-2 md:gap-16">
        {groups.map(({ heading, links }) => (
          <section key={heading}>
            <h2 className="text-base-content/60 font-sans text-xs tracking-[0.14em] uppercase">
              {heading}
            </h2>
            <ul className="border-base-300 divide-base-300 mt-4 divide-y border-y">
              {links.map(({ href, title, description }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group flex items-center justify-between gap-5 py-5"
                  >
                    <span className="min-w-0">
                      <span className="block font-serif text-xl">{title}</span>
                      <span className="text-base-content/60 mt-1 block text-sm">
                        {description}
                      </span>
                    </span>
                    <ArrowRight
                      className="text-base-content/40 group-hover:text-secondary size-5 shrink-0 transition duration-300 group-hover:translate-x-1"
                      strokeWidth={1.5}
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
