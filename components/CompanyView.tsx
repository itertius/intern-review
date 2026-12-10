"use client";
import Link from "next/link";
import { DICT, KIND_LABEL, tv, useLang } from "@/lib/i18n";
import type { Company } from "@/lib/reviews";
import { Back } from "./Icons";
import { RecBadge, RecDots, Tag } from "./ui";

export function CompanyView({ company }: { company: Company }) {
  const lang = useLang();
  const t = DICT[lang];
  const { reviews } = company;
  const yes = reviews.filter((r) => r.recCompany).length;

  return (
    <main id="main" className="mx-auto max-w-4xl px-5 pb-20 pt-28 sm:px-10 sm:pt-32">
      <Link href="/#browse" className="inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-bold text-mute transition-colors hover:text-signal">
        <Back /> {t.back}
      </Link>

      <header className="rise mt-4 border-b border-line pb-8">
        <div className="flex flex-wrap gap-1.5">
          {company.kinds.map((k) => <Tag key={k}>{KIND_LABEL[lang][k]}</Tag>)}
        </div>
        <h1 className="mt-4 text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-tight">{company.name}</h1>
        <p className="mt-3 text-[1.0625rem] text-mute">{company.positions.join(" · ")}</p>
        <div className="mt-5">
          <RecDots votes={reviews.map((r) => r.recCompany)} label={t.recOf(yes, reviews.length)} />
        </div>
      </header>

      <ol className="mt-8 flex flex-col gap-6">
        {reviews.map((r, i) => {
          const facts: [string, string][] = [
            [t.weeks, r.weeks ? t.weeksN(r.weeks) : "—"],
            [t.pay, tv(lang, r.pay) || "—"],
            [t.mode, r.mode || "—"],
            [t.dress, tv(lang, r.dress) || "—"],
            [t.interview, tv(lang, r.interview) || "—"],
            [t.portal, tv(lang, r.portal) || "—"],
            r.gotPosition === "ใช่" ? [t.gotPosition, t.yes] : [t.actually, r.gotPosition || "—"],
            ...(r.stayAfter ? [[t.stayAfter, tv(lang, r.stayAfter)] as [string, string]] : []),
            ...(r.samePlace ? [[t.samePlace, tv(lang, r.samePlace)] as [string, string]] : []),
          ];
          return (
            <li key={r.id} className="rise rounded-2xl border border-line bg-card p-5 sm:p-7">
              <article aria-label={t.reviewN(i + 1, reviews.length)}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-[0.75rem] font-bold eyebrow text-signal">
                    {KIND_LABEL[lang][r.kind]} · {t.reviewN(i + 1, reviews.length)}
                  </p>
                </div>
                <h2 className="mt-2 font-display text-[1.125rem] font-bold leading-snug">{r.position || "—"}</h2>

                <div className="mt-4 flex flex-wrap gap-2">
                  <RecBadge ok={r.recCompany}>{t.recCompany}</RecBadge>
                  <RecBadge ok={r.recExperienced}>{t.recExperienced}</RecBadge>
                  <RecBadge ok={r.recNewcomer}>{t.recNewcomer}</RecBadge>
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 border-y border-line py-5 sm:grid-cols-2">
                  {facts.map(([k, v]) => (
                    <div key={k} className="flex flex-col">
                      <dt className="text-[0.75rem] font-bold eyebrow text-mute">{k}</dt>
                      <dd className="text-[0.9375rem] font-semibold">{v}</dd>
                    </div>
                  ))}
                </dl>

                {r.work && (
                  <section className="mt-6">
                    <h3 className="text-[0.9375rem] font-bold text-signal">{t.work}</h3>
                    <p lang="th" className="prose-review mt-2 text-[1rem] leading-[1.8]">{r.work}</p>
                  </section>
                )}
                {r.other && (
                  <section className="mt-6">
                    <h3 className="text-[0.9375rem] font-bold text-signal">{t.other}</h3>
                    <p lang="th" className="prose-review mt-2 text-[1rem] leading-[1.8]">{r.other}</p>
                  </section>
                )}
              </article>
            </li>
          );
        })}
      </ol>
    </main>
  );
}
