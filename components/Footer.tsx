"use client";
import { DICT, useLang } from "@/lib/i18n";

export function Footer({ source }: { source: string }) {
  const t = DICT[useLang()];
  return (
    <footer className="border-t border-line px-5 py-8 text-[0.875rem] text-mute sm:px-10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
        <p>{t.unofficial}</p>
        <p className="flex gap-4">
          <a href={source} target="_blank" rel="noreferrer" className="font-semibold hover:text-signal">{t.source}</a>
          <a href="https://witsanupong-kolakul.com" className="font-semibold hover:text-signal">{t.portfolio}</a>
        </p>
      </div>
    </footer>
  );
}
