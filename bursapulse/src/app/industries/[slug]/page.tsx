import { notFound } from "next/navigation";
import { industries as allIndustries } from "@/data/industries";
import {
  getIndustryBySlug,
  getDigestsForIndustry,
  getCompaniesForIndustry,
} from "@/lib/data";
import DigestCard from "@/components/DigestCard";
import CompanyCard from "@/components/CompanyCard";
import SectionHeader from "@/components/SectionHeader";

export function generateStaticParams() {
  return allIndustries.map((i) => ({ slug: i.slug }));
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const digests = getDigestsForIndustry(industry.slug);
  const companies = getCompaniesForIndustry(industry.slug);

  return (
    <div className="py-10 pb-16">
      <p className="text-xs uppercase tracking-wide text-muted mb-2">
        {industry.nameLocal}
      </p>
      <h1 className="font-serif text-3xl sm:text-4xl leading-tight mb-3">
        {industry.name}
      </h1>
      <p className="text-base max-w-2xl mb-10">{industry.description}</p>

      <SectionHeader title="Companies" count={companies.length} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6 mb-12">
        {companies.map((company) => (
          <CompanyCard key={company.slug} company={company} />
        ))}
      </div>

      <SectionHeader title="Digests" count={digests.length} />
      <div>
        {digests.length === 0 ? (
          <p className="py-6 text-muted text-sm">No digests yet for this industry.</p>
        ) : (
          digests.map((digest) => <DigestCard key={digest.slug} digest={digest} />)
        )}
      </div>
    </div>
  );
}
