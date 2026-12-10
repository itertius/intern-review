import type { ReactNode } from "react";
import { Check, Close } from "./Icons";

export function Tag({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center rounded-full border border-line px-2.5 py-0.5 text-[0.8125rem] font-semibold text-mute">{children}</span>;
}

/** Recommend / don't, with an icon so it never relies on colour alone. */
export function RecBadge({ ok, children }: { ok: boolean; children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.8125rem] font-bold ${
        ok ? "bg-violet/12 text-violet" : "bg-signal-soft text-signal"
      }`}
    >
      {ok ? <Check width={14} height={14} /> : <Close width={14} height={14} />}
      {children}
    </span>
  );
}

/** One dot per review: filled = recommends the company. */
export function RecDots({ votes, label }: { votes: boolean[]; label: string }) {
  return (
    <span className="inline-flex items-center gap-2" title={label}>
      <span className="inline-flex flex-wrap gap-1" aria-hidden>
        {votes.map((v, i) => (
          <span key={i} className={`size-2.5 rounded-full ${v ? "bg-violet" : "border border-signal"}`} />
        ))}
      </span>
      <span className="text-[0.8125rem] font-bold text-mute tnum">{label}</span>
    </span>
  );
}
