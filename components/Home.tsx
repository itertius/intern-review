"use client";
import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import { DICT, KIND_LABEL, tv, useLang } from "@/lib/i18n";
import type { CompanySummary, Kind } from "@/lib/reviews";
import { Arrow, External, Search } from "./Icons";
import { RecDots, Tag } from "./ui";

type Stats = { reviews: number; companies: number; recCompany: number; paid: number; hybrid: number; avgWeeks: number };
type Sort = "name" | "count" | "rec";
type Pay = "all" | "paid" | "unpaid";

const PAID = ["รายเดือน", "รายวัน"];
const pct = (x: number) => `${Math.round(x * 100)}%`;

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`min-h-9 rounded-full border px-3.5 text-[0.875rem] font-bold transition-colors ${
        on ? "border-signal bg-signal-soft text-signal" : "border-line text-mute hover:border-mute hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-[0.75rem] font-bold eyebrow text-mute">{label}</span>
      {children}
    </div>
  );
}

export function Home({ companies, stats, source }: { companies: CompanySummary[]; stats: Stats; source: string }) {
  const lang = useLang();
  const t = DICT[lang];
  const [q, setQ] = useState("");
  const [kind, setKind] = useState<Kind | "all">("all");
  const [mode, setMode] = useState<string>("all");
  const [pay, setPay] = useState<Pay>("all");
  const [sort, setSort] = useState<Sort>("count");
  const dq = useDeferredValue(q.trim().toLowerCase());

  const shown = useMemo(() => {
    const words = dq.split(/\s+/).filter(Boolean);
    const list = companies.filter(
      (c) =>
        words.every((w) => c.haystack.includes(w)) &&
        (kind === "all" || c.kinds.includes(kind)) &&
        (mode === "all" || c.modes.includes(mode)) &&
        (pay === "all" || (pay === "paid" ? c.pays.some((p) => PAID.includes(p)) : c.pays.some((p) => !PAID.includes(p)))),
    );
    const byName = (a: CompanySummary, b: CompanySummary) => a.name.localeCompare(b.name, "th");
    return list.sort((a, b) =>
      sort === "name" ? byName(a, b) : sort === "count" ? b.count - a.count || byName(a, b) : b.recRate - a.recRate || b.count - a.count || byName(a, b),
    );
  }, [companies, dq, kind, mode, pay, sort]);

  const filtered = q !== "" || kind !== "all" || mode !== "all" || pay !== "all";
  const reset = () => { setQ(""); setKind("all"); setMode("all"); setPay("all"); };

  const figures: [string, string][] = [
    [String(stats.reviews), t.reviews],
    [String(stats.companies), t.companies],
    [pct(stats.recCompany), t.recommend],
    [pct(stats.paid), t.paid],
    [stats.avgWeeks.toFixed(1), t.avgWeeks],
  ];

  return (
    <>
      <section className="sky relative overflow-hidden border-b border-line px-5 pb-12 pt-32 sm:px-10 sm:pb-16 sm:pt-40">
        <div className="relative mx-auto max-w-6xl">
          <p className="rise text-[0.8125rem] font-bold eyebrow text-signal">{t.tagline}</p>
          <h1 className="rise mt-4 max-w-3xl font-display text-[clamp(2.1rem,5vw,3.5rem)] font-bold leading-[1.1] tracking-[-0.02em]">{t.heroTitle}</h1>
          <p className="rise mt-5 max-w-2xl text-[1.125rem] leading-relaxed text-mute">{t.heroBody}</p>
          <div className="rise mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href="#browse" className="inline-flex h-11 items-center gap-2 rounded-full bg-cta px-5 text-[0.9375rem] font-bold text-cta-text transition-[filter] hover:brightness-110">
              {t.results(stats.companies)} <Arrow />
            </a>
            <a href={source} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-bold text-ink underline-offset-4 hover:underline">
              {t.source} <External />
            </a>
          </div>
          <dl className="rise mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-5">
            {figures.map(([v, l]) => (
              <div key={l} className="bg-card px-5 py-4">
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-[1.75rem] font-bold leading-none tnum">{v}</dd>
                <dd className="mt-2 text-[0.8125rem] font-semibold text-mute">{l}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-[0.8125rem] text-mute">{t.unofficial}</p>
        </div>
      </section>

      <section id="browse" className="scroll-mt-20 px-5 py-10 sm:px-10">
        <div className="mx-auto max-w-6xl">
        <label className="relative block">
          <span className="sr-only">{t.search}</span>
          <Search width={18} height={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-mute" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t.search}
            className="h-12 w-full rounded-full border border-line bg-card pl-11 pr-5 text-[1rem] outline-none transition-colors focus:border-signal"
          />
        </label>

        <div className="mt-5 flex flex-col gap-3">
          <Group label={t.type}>
            <Chip on={kind === "all"} onClick={() => setKind("all")}>{t.all}</Chip>
            {(["intern", "coop"] as const).map((k) => (
              <Chip key={k} on={kind === k} onClick={() => setKind(k)}>{KIND_LABEL[lang][k]}</Chip>
            ))}
          </Group>
          <Group label={t.mode}>
            {["all", "Onsite", "Hybrid", "Online"].map((m) => (
              <Chip key={m} on={mode === m} onClick={() => setMode(m)}>{m === "all" ? t.all : m}</Chip>
            ))}
          </Group>
          <Group label={t.pay}>
            {(["all", "paid", "unpaid"] as const).map((p) => (
              <Chip key={p} on={pay === p} onClick={() => setPay(p)}>{p === "all" ? t.all : p === "paid" ? t.paidChip : tv(lang, "ไม่ได้รับค่าตอบแทน")}</Chip>
            ))}
          </Group>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
          <p className="text-[0.9375rem] font-bold" aria-live="polite">
            {t.results(shown.length)}
            {filtered && (
              <button type="button" onClick={reset} className="ml-3 font-bold text-signal underline-offset-4 hover:underline">{t.clear}</button>
            )}
          </p>
          <label className="flex items-center gap-2 text-[0.875rem] font-semibold text-mute">
            {t.sort}
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="h-9 rounded-full border border-line bg-card px-3 font-bold text-ink">
              <option value="count">{t.sortCount}</option>
              <option value="rec">{t.sortRec}</option>
              <option value="name">{t.sortName}</option>
            </select>
          </label>
        </div>

        {shown.length === 0 ? (
          <p className="py-16 text-center text-mute">{t.empty}</p>
        ) : (
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((c) => {
              const yes = Math.round(c.recRate * c.count);
              return (
                <li key={c.slug}>
                  <Link
                    href={`/company/${c.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-line bg-card p-5 transition-[border-color,transform] hover:-translate-y-0.5 hover:border-signal"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="text-[1.0625rem] font-bold leading-snug">{c.name}</h2>
                      <span className="shrink-0 rounded-full bg-signal-soft px-2.5 py-0.5 text-[0.75rem] font-bold text-signal tnum">
                        {c.count} {t.reviews}
                      </span>
                    </div>
                    <p className="mt-2 line-clamp-2 text-[0.9375rem] text-mute">{c.positions.join(" · ")}</p>
                    <div className="mt-auto pt-4">
                      <RecDots votes={Array.from({ length: c.count }, (_, i) => i < yes)} label={t.recOf(yes, c.count)} />
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {c.kinds.includes("coop") && <Tag>{KIND_LABEL[lang].coop}</Tag>}
                        {c.modes.map((m) => <Tag key={m}>{m}</Tag>)}
                        {c.pays.map((p) => <Tag key={p}>{tv(lang, p)}</Tag>)}
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
        </div>
      </section>
    </>
  );
}
