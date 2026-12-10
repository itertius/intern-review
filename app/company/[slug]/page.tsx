import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppBar } from "@/components/AppBar";
import { CompanyView } from "@/components/CompanyView";
import { Footer } from "@/components/Footer";
import { COMPANIES, companyBySlug, SOURCE_URL } from "@/lib/reviews";

export const dynamicParams = false;

export function generateStaticParams() {
  return COMPANIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/company/[slug]">): Promise<Metadata> {
  const c = companyBySlug((await params).slug);
  if (!c) return {};
  return {
    title: `${c.name} — Intern Review`,
    description: `${c.reviews.length} CEDT intern review${c.reviews.length > 1 ? "s" : ""}: ${c.positions.join(", ")}`,
  };
}

export default async function CompanyPage({ params }: PageProps<"/company/[slug]">) {
  const c = companyBySlug((await params).slug);
  if (!c) notFound();
  return (
    <>
      <a href="#main" className="skip-link">Skip to reviews</a>
      <AppBar />
      <CompanyView company={c} />
      <Footer source={SOURCE_URL} />
    </>
  );
}
