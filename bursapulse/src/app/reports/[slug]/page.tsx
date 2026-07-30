import Link from "next/link";
import { notFound } from "next/navigation";
import {
  digests as allDigests,
} from "@/data/digests";
import {
  getDigestBySlug,
  getCompanyBySlug,
  getIndustryBySlug,
} from "@/lib/data";
import { formatDate } from "@/lib/format";

export function generateStaticParams() {
  return allDigests.map((d) => ({ slug: d.slug }));
}

export default async function DigestPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const digest = getDigestBySlug(slug);
  if (!digest) notFound();

  const company = digest.companySlug ? getCompanyBySlug(digest.companySlug) : undefined;
  const industry = getIndustryBySlug(digest.industrySlug);

  return (
    <article className="py-10 pb-16 max-w-2xl">
      <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-accent font-medium mb-4">
        <span>{digest.sourceDetail}</span>
        <span className="text-muted normal-case">· {formatDate(digest.date)}</span>
      </div>

      <h1 className="font-serif text-3xl sm:text-4xl leading-tight mb-4">
        {digest.title}
      </h1>

      <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted mb-8">
        {company && (
          <Link href={`/companies/${company.slug}`} className="hover:text-accent">
            {company.name} ({company.ticker})
          </Link>
        )}
        {industry && (
          <Link href={`/industries/${industry.slug}`} className="hover:text-accent">
            {industry.name}
          </Link>
        )}
        <span>{digest.readMinutes} min read</span>
      </div>

      <div className="prose-none space-y-4 text-base leading-relaxed">
        {digest.body.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
