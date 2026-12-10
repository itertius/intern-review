"use client";
import { DICT, setLang, useLang } from "@/lib/i18n";

/** TH / EN pill. The choice is remembered in this browser. */
export function LangToggle() {
  const lang = useLang();
  const next = lang === "th" ? "en" : "th";
  return (
    <button
      type="button"
      onClick={() => setLang(next)}
      aria-label={DICT[lang].switchLang}
      className="inline-flex h-11 items-center rounded-full border border-white/15 px-1 text-[0.8125rem] font-bold tracking-wide transition-colors hover:border-white/40"
    >
      {(["th", "en"] as const).map((l) => (
        <span key={l} className={`rounded-full px-2.5 py-1.5 ${l === lang ? "bg-[#fb923c] text-[#1a0d02]" : "text-[#b8c2da]"}`}>
          {l.toUpperCase()}
        </span>
      ))}
    </button>
  );
}
