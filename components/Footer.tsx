import { useTranslations } from "next-intl";
import Link from "next/link";
import BrandMark from "./BrandMark";

const LINKS = [
  { href: "/privacy", key: "privacy" },
  { href: "/terms", key: "terms" },
  { href: "/sitemap", key: "sitemap" },
] as const;

export default function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer className="bg-base-200 border-base-300 border-t">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="flex items-center gap-2.5 font-serif text-lg">
              <BrandMark className="size-6" />
              {t("name")}
            </p>
            <p className="text-base-content/60 mt-2 text-sm">{t("tagline")}</p>
          </div>
          <nav className="text-base-content/60 flex gap-6 text-sm">
            {LINKS.map(({ href, key }) => (
              <Link
                key={key}
                href={href}
                className="hover:text-base-content transition-colors duration-300"
              >
                {t(key)}
              </Link>
            ))}
          </nav>
        </div>
        <hr className="border-base-300 my-8" />
        <p className="text-base-content/60 text-xs">
          © {new Date().getFullYear()} {t("name")}. {t("rights")}
        </p>
      </div>
    </footer>
  );
}
