import Link from "next/link";
import { notFound } from "next/navigation";
import { companies as allCompanies } from "@/data/companies";
import {
  getCompanyBySlug,
  getIndustryBySlug,
  getDigestsForCompany,
} from "@/lib/data";
import DigestCard from "@/components/DigestCard";
import SectionHeader from "@/components/SectionHeader";

export function generateStaticParams() {
  return allCompanies.map((c) => ({ slug: c.slug }));
}

export default async function CompanyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);
  if (!company) notFound();

  const industry = getIndustryBySlug(company.industrySlug);
  const digests = getDigestsForCompany(company.slug);

  return (
    <div className="py-10 pb-16">
      <div className="flex items-center justify-between text-xs uppercase tracking-wide text-muted mb-2">
        {industry && (
          <Link href={`/industries/${industry.slug}`} className="hover:text-accent">
            {industry.name}
          </Link>
        )}
        <span>{company.index}</span>
      </div>
      <h1 className="font-serif text-3xl sm:text-4xl leading-tight mb-1">
        {company.name}
      </h1>
      <p className="text-sm text-muted mb-6">{company.ticker}</p>
      <p className="text-base max-w-2xl mb-10">{company.summary}</p>

      <SectionHeader title="Digests" count={digests.length} />
      <div>
        {digests.length === 0 ? (
          <p className="py-6 text-muted text-sm">No digests yet for this company.</p>
        ) : (
          digests.map((digest) => <DigestCard key={digest.slug} digest={digest} />)
        )}
      </div>
    </div>
  );
}
