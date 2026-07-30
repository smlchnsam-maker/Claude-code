import Link from "next/link";
import { Company } from "@/lib/types";
import { getIndustryBySlug } from "@/lib/data";

export default function CompanyCard({ company }: { company: Company }) {
  const industry = getIndustryBySlug(company.industrySlug);

  return (
    <Link
      href={`/companies/${company.slug}`}
      className="block p-5 rounded-lg border border-border bg-surface hover:border-accent transition-colors"
    >
      <div className="flex items-center justify-between text-xs uppercase tracking-wide text-muted mb-2">
        <span>{industry?.name}</span>
        <span>{company.index}</span>
      </div>
      <h3 className="font-serif text-lg leading-snug">{company.name}</h3>
      <p className="text-xs text-muted mt-1">{company.ticker}</p>
      <p className="text-sm text-foreground/80 mt-3">{company.summary}</p>
    </Link>
  );
}
