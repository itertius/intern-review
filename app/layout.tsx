import type { Metadata, Viewport } from "next";
import { Manrope, Noto_Sans_Thai, Unbounded } from "next/font/google";
import "./globals.css";

// Same families as witsanupong-kolakul.com: Unbounded for display, Manrope for text, Noto Sans Thai for Thai glyphs.
const display = Unbounded({ variable: "--font-unbounded", subsets: ["latin"], weight: ["500", "700", "800"] });
const text = Manrope({ variable: "--font-manrope", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const thai = Noto_Sans_Thai({ variable: "--font-thai", subsets: ["thai"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://intern-review.witsanupong-kolakul.com"),
  title: "Intern Review — CEDT 2026",
  description: "Internship and co-op reviews from Chula CEDT students, summer 2026: work, pay, interviews and whether they recommend it.",
  openGraph: { title: "Intern Review — CEDT 2026", description: "รีวิวฝึกงานและสหกิจศึกษาจากนิสิต CEDT จุฬาฯ 2569", type: "website" },
};

// The top bar is dark in both themes, like the portfolio's.
export const viewport: Viewport = { themeColor: "#02040a" };

// Runs before paint. Theme: saved choice, else system, else dark. Language: saved choice, else Thai.
const INIT = `try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.dataset.theme=t;var l=new URLSearchParams(location.search).get("lang")||localStorage.getItem("lang");if(l==="en"||l==="th")document.documentElement.lang=l}catch(e){document.documentElement.dataset.theme="dark"}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th" data-theme="dark" suppressHydrationWarning className={`${display.variable} ${text.variable} ${thai.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INIT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
