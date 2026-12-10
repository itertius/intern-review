import type { SVGProps } from "react";

const base = { width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
type P = SVGProps<SVGSVGElement>;

export const Check = (p: P) => <svg {...base} {...p}><path d="M3 8.5l3.2 3L13 4.5" /></svg>;
export const Close = (p: P) => <svg {...base} {...p}><path d="M4 4l8 8M12 4l-8 8" /></svg>;
export const External = (p: P) => <svg {...base} {...p}><path d="M6 3H3.5v9.5H13V10M9 3h4v4M13 3L7.5 8.5" /></svg>;
export const Back = (p: P) => <svg {...base} {...p}><path d="M13 8H3M7 4L3 8l4 4" /></svg>;
export const Arrow = (p: P) => <svg {...base} {...p}><path d="M3 8h10M9 4l4 4-4 4" /></svg>;
export const Search = (p: P) => <svg {...base} {...p}><circle cx="7" cy="7" r="4.25" /><path d="M10.2 10.2L13.5 13.5" /></svg>;
export const Sun = (p: P) => <svg {...base} {...p}><circle cx="8" cy="8" r="2.75" /><path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1 1M11.6 11.6l1 1M12.6 3.4l-1 1M4.4 11.6l-1 1" /></svg>;
export const Moon = (p: P) => <svg {...base} {...p}><path d="M13.5 9.6A5.8 5.8 0 0 1 6.4 2.5a5.8 5.8 0 1 0 7.1 7.1z" /></svg>;
