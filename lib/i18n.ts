"use client";
import { useSyncExternalStore } from "react";

export type Lang = "th" | "en";

const subscribe = (cb: () => void) => {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  return () => mo.disconnect();
};
const read = (): Lang => (document.documentElement.lang === "en" ? "en" : "th");

/** Current UI language, from <html lang>. Thai on the server and during hydration. */
export const useLang = () => useSyncExternalStore(subscribe, read, () => "th" as Lang);

export function setLang(lang: Lang) {
  document.documentElement.lang = lang;
  try { localStorage.setItem("lang", lang); } catch { /* private mode: still switches for this visit */ }
}

export const DICT = {
  th: {
    brand: "Intern Review",
    tagline: "รีวิวฝึกงาน CEDT 2026",
    heroTitle: "ฝึกงานที่ไหนดี ถามรุ่นพี่ก่อน",
    heroBody: "รีวิวฝึกงานและสหกิจศึกษาจากนิสิต CEDT จุฬาฯ รุ่นที่ฝึกช่วงฤดูร้อน 2569 ทั้งเนื้องาน ค่าตอบแทน การสัมภาษณ์ การเดินทาง และบรรยากาศจริง",
    source: "ดูชีตต้นฉบับ",
    unofficial: "ไม่ใช่เว็บทางการของภาควิชา เนื้อหาเป็นความเห็นส่วนตัวของผู้รีวิวแต่ละคน",
    reviews: "รีวิว",
    companies: "บริษัท",
    recommend: "แนะนำบริษัท",
    paid: "ได้ค่าตอบแทน",
    paidChip: "ได้ค่าตอบแทน",
    hybrid: "Hybrid",
    avgWeeks: "สัปดาห์โดยเฉลี่ย",
    search: "ค้นหาบริษัท ตำแหน่ง หรือคำในรีวิว…",
    all: "ทั้งหมด",
    type: "ประเภท",
    mode: "รูปแบบ",
    pay: "ค่าตอบแทน",
    sort: "เรียง",
    sortName: "ชื่อ ก–ฮ",
    sortCount: "รีวิวมากสุด",
    sortRec: "แนะนำมากสุด",
    results: (n: number) => `${n} บริษัท`,
    empty: "ไม่พบบริษัทที่ตรงกับตัวกรอง",
    clear: "ล้างตัวกรอง",
    recOf: (y: number, n: number) => `แนะนำ ${y}/${n}`,
    back: "ทุกบริษัท",
    reviewN: (i: number, n: number) => `รีวิว ${i} จาก ${n}`,
    position: "ตำแหน่งที่สมัคร",
    gotPosition: "ได้ทำตำแหน่งที่สมัคร",
    actually: "ได้ทำจริง",
    weeks: "ระยะเวลา",
    weeksN: (n: number) => `${n} สัปดาห์`,
    dress: "การแต่งกาย",
    interview: "การสัมภาษณ์",
    portal: "Intern Portal",
    work: "งานที่ได้รับมอบหมาย",
    other: "สิ่งอื่น ๆ นอกเหนือจากงาน",
    recCompany: "แนะนำบริษัท",
    recExperienced: "แนะนำสำหรับคนมีประสบการณ์",
    recNewcomer: "แนะนำสำหรับมือใหม่",
    stayAfter: "ทำงานต่อหลังจบ",
    samePlace: "ที่เดียวกับฝึกงานฤดูร้อน",
    yes: "ใช่",
    no: "ไม่",
    rec: "แนะนำ",
    notRec: "ไม่แนะนำ",
    portfolio: "witsanupong-kolakul.com",
    switchLang: "Switch to English",
  },
  en: {
    brand: "Intern Review",
    tagline: "CEDT internship reviews 2026",
    heroTitle: "Before you pick, ask the seniors",
    heroBody: "Internship and co-op reviews from Chula CEDT students who interned in summer 2026: the work, pay, interviews, commute and what it was really like.",
    source: "View source sheet",
    unofficial: "Unofficial. Each review is the personal opinion of the student who wrote it.",
    reviews: "reviews",
    companies: "companies",
    recommend: "recommend company",
    paid: "paid",
    paidChip: "Paid",
    hybrid: "hybrid",
    avgWeeks: "weeks on average",
    search: "Search company, role or anything in reviews…",
    all: "All",
    type: "Type",
    mode: "Mode",
    pay: "Pay",
    sort: "Sort",
    sortName: "Name",
    sortCount: "Most reviews",
    sortRec: "Most recommended",
    results: (n: number) => `${n} ${n === 1 ? "company" : "companies"}`,
    empty: "No company matches these filters.",
    clear: "Clear filters",
    recOf: (y: number, n: number) => `${y}/${n} recommend`,
    back: "All companies",
    reviewN: (i: number, n: number) => `Review ${i} of ${n}`,
    position: "Applied for",
    gotPosition: "Did the role applied for",
    actually: "Actually did",
    weeks: "Duration",
    weeksN: (n: number) => `${n} weeks`,
    dress: "Dress code",
    interview: "Interview",
    portal: "Intern Portal",
    work: "The work",
    other: "Beyond the work",
    recCompany: "Recommends company",
    recExperienced: "For experienced",
    recNewcomer: "For newcomers",
    stayAfter: "Would work here after graduating",
    samePlace: "Same place as summer internship",
    yes: "Yes",
    no: "No",
    rec: "Recommend",
    notRec: "Don't recommend",
    portfolio: "witsanupong-kolakul.com",
    switchLang: "เปลี่ยนเป็นภาษาไทย",
  },
} as const;

export type Dict = (typeof DICT)["th"] | (typeof DICT)["en"];

export const KIND_LABEL = { th: { intern: "ฝึกงาน", coop: "สหกิจศึกษา" }, en: { intern: "Internship", coop: "Co-op" } } as const;

/** English for the sheet's fixed choices. Free-text answers pass through unchanged. */
const VALUE_EN: Record<string, string> = {
  "รายเดือน": "Monthly pay",
  "รายวัน": "Daily pay",
  "ไม่ได้รับค่าตอบแทน": "Unpaid",
  "เบี้ยเลี้ยงเล็กน้อย": "Small allowance",
  "เลี้ยงอาหาร": "Meals provided",
  "ชุดอะไรก็ได้": "Anything goes",
  "ชุดนิสิต": "Student uniform",
  "มีสัมภาษณ์คำถามทั่วไป": "General interview",
  "ไม่มีสัมภาษณ์": "No interview",
  "มีสัมภาษณ์คำถามทางเทคนิค": "Technical interview",
  "มีสัมภาษณ์และแบบทดสอบ": "Interview and test",
  "ไม่มีสัมภาษณ์ แต่มีแบบทดสอบ": "Test, no interview",
  "ในระบบ": "Via portal",
  "นอกระบบ": "Outside portal",
  "ทำที่อื่น": "Elsewhere",
  "ไม่ใช่": "No",
  "ใช่": "Yes",
};

export const tv = (lang: Lang, v: string) => (lang === "en" ? VALUE_EN[v] ?? v : v);
