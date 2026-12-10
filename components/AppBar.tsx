import Link from "next/link";
import { LangToggle } from "./LangToggle";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

/** Fixed top bar. Dark in both themes, as on the portfolio. */
export function AppBar() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-3 border-b border-white/10 bg-[#02040a]/95 px-5 py-3 text-[#eef2ff] backdrop-blur sm:px-10">
      <Link href="/" className="inline-flex min-h-11 items-center gap-2.5 font-display text-[0.9375rem] font-bold tracking-wide">
        <Logo size={32} />
        Intern Review
      </Link>
      <div className="flex items-center gap-2 text-sm sm:gap-3">
        <a href="https://witsanupong-kolakul.com" className="hidden min-h-11 items-center px-2 font-semibold text-[#b8c2da] transition-colors hover:text-[#eef2ff] md:inline-flex">
          W. Kolakul
        </a>
        <LangToggle />
        <ThemeToggle />
      </div>
    </header>
  );
}
