"use client";

import { SECTIONS } from "@/lib/site";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import BrandMark from "./BrandMark";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeSwitcher from "./ThemeSwitcher";

export default function Navigation() {
  const t = useTranslations("Navigation");
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // On other pages the section links point back to the home page.
  const prefix = pathname === "/" ? "" : "/";
  const links = SECTIONS.map((id) => ({ id, href: `${prefix}#${id}` }));

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <header className="bg-base-100 border-base-300 sticky top-0 z-40 border-b">
      <nav className="mx-auto flex h-15 max-w-6xl items-center justify-between px-6 md:h-18">
        <Link
          href="/"
          className="flex items-center gap-2.5"
          onClick={() => setIsOpen(false)}
        >
          <BrandMark className="size-6" />
          <span className="font-serif text-lg whitespace-nowrap">
            {t("siteName")}
          </span>
        </Link>

        <ul className="hidden items-center gap-9 text-sm md:flex">
          {links.map(({ id, href }) => (
            <li key={id}>
              <a
                href={href}
                className="text-base-content/70 hover:text-base-content hover:decoration-accent underline decoration-transparent underline-offset-8 transition-colors duration-300"
              >
                {t(id)}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher />
          <ThemeSwitcher />
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="btn btn-ghost btn-circle md:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? t("closeMenu") : t("openMenu")}
        >
          {isOpen ? (
            <X className="size-5" strokeWidth={1.5} />
          ) : (
            <Menu className="size-5" strokeWidth={1.5} />
          )}
        </button>
      </nav>

      {isOpen && (
        <div
          id="mobile-menu"
          className="fade-in bg-base-100 border-base-300 h-[calc(100dvh-3.75rem)] border-t px-6 py-8 md:hidden"
        >
          <ul>
            {links.map(({ id, href }) => (
              <li key={id}>
                <a
                  href={href}
                  onClick={() => setIsOpen(false)}
                  className="border-base-300 block border-b py-4 font-serif text-2xl"
                >
                  {t(id)}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex items-center justify-between">
            <LanguageSwitcher />
            <ThemeSwitcher />
          </div>
        </div>
      )}
    </header>
  );
}
