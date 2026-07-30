import Link from "next/link";
import { Industry } from "@/lib/types";
import { getCompaniesForIndustry } from "@/lib/data";

export default function IndustryCard({ industry }: { industry: Industry }) {
  const companyCount = getCompaniesForIndustry(industry.slug).length;

  return (
    <Link
      href={`/industries/${industry.slug}`}
      className="block p-5 rounded-lg border border-border bg-surface hover:border-accent transition-colors"
    >
      <div className="flex items-center justify-between text-xs uppercase tracking-wide text-muted mb-2">
        <span>{industry.nameLocal}</span>
        <span>{companyCount} companies</span>
      </div>
      <h3 className="font-serif text-lg leading-snug">{industry.name}</h3>
      <p className="text-sm text-foreground/80 mt-3">{industry.description}</p>
    </Link>
  );
}
