import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, ExternalLink } from "lucide-react";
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
        {digest.verified && (
          <span className="inline-flex items-center gap-1 text-emerald-700">
            <BadgeCheck size={14} /> Sourced
          </span>
        )}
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

      {digest.sources && digest.sources.length > 0 && (
        <div className="mt-10 pt-6 border-t border-border">
          <h2 className="text-xs uppercase tracking-wide text-muted mb-3">Sources</h2>
          <ul className="space-y-2 text-sm">
            {digest.sources.map((source) => (
              <li key={source.url}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-1 text-accent hover:underline"
                >
                  <ExternalLink size={13} className="mt-0.5 shrink-0" />
                  <span>{source.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}
