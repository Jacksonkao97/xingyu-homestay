"use client";

import { sendGAEvent } from "@next/third-parties/google";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useMessages, useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Eyebrow from "./Eyebrow";

export default function Gallery() {
  const t = useTranslations("Gallery");
  const items = useMessages().Gallery.items;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selected !== null && dialog && !dialog.open) dialog.showModal();
  }, [selected]);

  const open = (index: number) => {
    setSelected(index);
    sendGAEvent("event", "gallery_open", {
      event_category: "gallery",
      event_label: items[index].image,
    });
  };

  const step = (delta: number) =>
    setSelected((i) =>
      i === null ? i : (i + delta + items.length) % items.length,
    );

  const current = selected === null ? null : items[selected];

  return (
    <section id="gallery" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <h2 className="mt-5 text-3xl md:text-4xl">{t("title")}</h2>
        <p className="text-base-content/70 mt-4 max-w-xl">{t("subtitle")}</p>

        <ul className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-6">
          {items.map((item, index) => (
            <li
              key={item.image}
              className={
                index === 0
                  ? "md:col-span-6"
                  : index < 4
                    ? "md:col-span-2"
                    : "md:col-span-3"
              }
            >
              <button
                type="button"
                onClick={() => open(index)}
                aria-label={t("open", { title: item.title })}
                className="group block w-full text-left"
              >
                <span
                  className={`rounded-box bg-base-200 relative block overflow-hidden ${
                    index === 0 ? "h-60 md:h-[30rem]" : "h-64 md:h-80"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes={
                      index === 0
                        ? "(min-width: 1152px) 1104px, 100vw"
                        : index < 4
                          ? "(min-width: 768px) 33vw, 100vw"
                          : "(min-width: 768px) 50vw, 100vw"
                    }
                    className="object-cover transition duration-700 ease-out group-hover:scale-[1.02] group-hover:opacity-90"
                  />
                </span>
                <span className="border-base-300 text-base-content/70 group-hover:text-base-content mt-3 flex items-baseline justify-between border-b pb-3 text-sm transition-colors">
                  {item.title}
                  <span className="text-base-content/40 tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setSelected(null)}
        onClick={(e) =>
          e.target === e.currentTarget && dialogRef.current?.close()
        }
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        aria-label={current?.title}
        className="backdrop:bg-ink/90 m-auto size-full max-h-none max-w-none bg-transparent"
      >
        {current && selected !== null && (
          <div
            className="flex size-full flex-col items-center justify-center gap-4 p-4 md:p-10"
            onClick={(e) =>
              e.target === e.currentTarget && dialogRef.current?.close()
            }
          >
            <Image
              src={current.image}
              alt={current.title}
              width={1024}
              height={1024}
              sizes="(min-width: 768px) 80vw, 100vw"
              className="rounded-box max-h-[78vh] w-auto object-contain"
            />
            <div className="flex w-full max-w-3xl items-center justify-between gap-4 text-white">
              <button
                type="button"
                onClick={() => step(-1)}
                className="btn btn-circle btn-ghost text-white hover:bg-white/10"
                aria-label={t("previous")}
              >
                <ChevronLeft className="size-6" strokeWidth={1.5} />
              </button>
              <p className="text-center">
                <span className="font-serif text-lg">{current.title}</span>
                <span className="block text-sm text-white/60">
                  {t("counter", { current: selected + 1, total: items.length })}
                </span>
              </p>
              <button
                type="button"
                onClick={() => step(1)}
                className="btn btn-circle btn-ghost text-white hover:bg-white/10"
                aria-label={t("next")}
              >
                <ChevronRight className="size-6" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        )}
        <button
          type="button"
          autoFocus
          onClick={() => dialogRef.current?.close()}
          className="btn btn-circle btn-ghost absolute top-4 right-4 text-white hover:bg-white/10"
          aria-label={t("close")}
        >
          <X className="size-6" strokeWidth={1.5} />
        </button>
      </dialog>
    </section>
  );
}
