import raw from "@/data/cedt_internship_review_2026.json";

type Row = Record<string, string | null | undefined>;

export type Kind = "intern" | "coop";

export type Review = {
  id: string;
  kind: Kind;
  company: string;
  position: string;
  /** "ใช่" when they did the role they applied for; otherwise what they actually did. */
  gotPosition: string;
  weeks: number | null;
  pay: string;
  mode: string;
  dress: string;
  interview: string;
  portal: string;
  work: string;
  other: string;
  recCompany: boolean;
  recExperienced: boolean;
  recNewcomer: boolean;
  /** Co-op only. */
  stayAfter?: string;
  samePlace?: string;
};

export type Company = {
  slug: string;
  name: string;
  reviews: Review[];
  positions: string[];
  modes: string[];
  pays: string[];
  kinds: Kind[];
  recRate: number;
};

const s = (v: string | null | undefined) => (v ?? "").trim();
const clean = (v: string | null | undefined) => s(v).replace(/\s+/g, " ");
const yes = (v: string | null | undefined) => s(v) === "แนะนำ";

function toReview(r: Row, kind: Kind, i: number): Review {
  const c = kind === "intern";
  const w = Number.parseInt(s(c ? r["ระยะเวลาการฝึกงาน (จำนวนสัปดาห์)"] : r["ระยะเวลาการฝึกสหกิจฯ (จำนวนสัปดาห์)"]), 10);
  return {
    id: `${kind}-${s(r["ลำดับ"]) || i + 1}`,
    kind,
    company: clean(c ? r["บริษัทฝึกงาน"] : r["บริษัทฝึกสหกิจศึกษา"]),
    position: clean(c ? r["ตำแหน่งฝึกงาน (ตามที่สมัคร)"] : r["ตำแหน่งฝึกสหกิจฯ (ตามที่สมัคร)"]),
    gotPosition: clean(r["ได้ฝึกในตำแหน่งที่สมัคร"]),
    weeks: Number.isFinite(w) ? w : null,
    pay: clean(r["รูปแบบการได้รับค่าตอบแทน"]),
    mode: clean(r["รูปแบบการฝึกงาน"]),
    dress: clean(r["การแต่งกาย"]),
    interview: clean(r["รูปแบบการสัมภาษณ์"]),
    portal: clean(c ? r["ฝึกงานในระบบ Intern Portal หรือ นอกระบบ"] : r["ฝึกสหกิจฯ ในระบบ Intern Portal หรือ นอกระบบ"]),
    work: s(r["งานที่ได้รับมอบหมาย"]),
    other: s(r["สิ่งอื่น ๆ นอกเหนือจากงาน"]),
    recCompany: yes(r["แนะนำบริษัทมั้ย"]),
    recExperienced: yes(r["แนะนำตำแหน่งสำหรับคนที่มีประสบการณ์มั้ย"]),
    recNewcomer: yes(r["แนะนำตำแหน่งสำหรับคนที่สนใจแต่ไม่มีประสบการณ์มั้ย"]),
    ...(c
      ? {}
      : {
          stayAfter: clean(r["มีแนวโน้มจะทำงานที่นี่ต่อไหม (หลังเรียนจบแล้ว อยากสมัครที่นี่/ได้ Job Offer)"]),
          samePlace: clean(r["ฝึกสหกิจฯ ที่เดียวกับฝึกงานช่วง พ.ค. - ก.ค. 2569"]),
        }),
  };
}

/** Stable, URL-safe id for a (mostly Thai) company name: FNV-1a, base36. */
function slugOf(name: string) {
  let h = 0x811c9dc5;
  for (const ch of name) {
    h ^= ch.codePointAt(0)!;
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(36);
}

const uniq = <T,>(xs: T[]) => [...new Set(xs.filter(Boolean))];

export const SOURCE_URL: string = raw.source_url;

export const REVIEWS: Review[] = [
  ...(raw.internship_reviews as Row[]).map((r, i) => toReview(r, "intern", i)),
  ...(raw.coop_reviews as Row[]).map((r, i) => toReview(r, "coop", i)),
];

export const COMPANIES: Company[] = (() => {
  const by = new Map<string, Review[]>();
  for (const r of REVIEWS) by.set(r.company, [...(by.get(r.company) ?? []), r]);
  return [...by]
    .map(([name, reviews]) => ({
      slug: slugOf(name),
      name,
      reviews,
      positions: uniq(reviews.map((r) => r.position)),
      modes: uniq(reviews.map((r) => r.mode)),
      pays: uniq(reviews.map((r) => r.pay)),
      kinds: uniq(reviews.map((r) => r.kind)),
      recRate: reviews.filter((r) => r.recCompany).length / reviews.length,
    }))
    .sort((a, b) => a.name.localeCompare(b.name, "th"));
})();

export const companyBySlug = (slug: string) => COMPANIES.find((c) => c.slug === slug);

/** Slim per-company record for the client-side browser (search runs over the full text). */
export type CompanySummary = Omit<Company, "reviews"> & {
  count: number;
  portal: string[];
  haystack: string;
};

export const SUMMARIES: CompanySummary[] = COMPANIES.map(({ reviews, ...c }) => ({
  ...c,
  count: reviews.length,
  portal: uniq(reviews.map((r) => r.portal)),
  haystack: [c.name, ...c.positions, ...reviews.flatMap((r) => [r.work, r.other, r.gotPosition])].join("\n").toLowerCase(),
}));

const share = (pred: (r: Review) => boolean) => REVIEWS.filter(pred).length / REVIEWS.length;

export const STATS = {
  reviews: REVIEWS.length,
  companies: COMPANIES.length,
  recCompany: share((r) => r.recCompany),
  paid: share((r) => r.pay === "รายเดือน" || r.pay === "รายวัน"),
  hybrid: share((r) => r.mode === "Hybrid"),
  avgWeeks: (() => {
    const w = REVIEWS.map((r) => r.weeks).filter((x): x is number => x !== null);
    return w.reduce((a, b) => a + b, 0) / w.length;
  })(),
};
