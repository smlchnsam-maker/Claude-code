import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Digest } from "@/lib/types";
import { formatDate } from "@/lib/format";
import { getCompanyBySlug } from "@/lib/data";

export default function FeaturedDigest({ digest }: { digest: Digest }) {
  const company = digest.companySlug ? getCompanyBySlug(digest.companySlug) : undefined;

  return (
    <section className="py-10 sm:py-14 border-b border-border">
      <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-accent font-medium mb-4">
        <span>Top Digest</span>
        <span className="text-muted normal-case">· {formatDate(digest.date)}</span>
      </div>
      <Link href={`/reports/${digest.slug}`} className="group">
        <h1 className="font-serif italic text-3xl sm:text-5xl leading-tight max-w-3xl group-hover:text-accent transition-colors">
          {digest.title}
        </h1>
      </Link>
      <p className="text-sm text-muted mt-4">
        {digest.sourceDetail}
        {company ? ` · ${company.name} (${company.ticker})` : ""}
      </p>
      <Link
        href={`/reports/${digest.slug}`}
        className="inline-flex items-center gap-1 text-accent text-sm font-medium mt-4 hover:gap-2 transition-all"
      >
        Read full digest <ArrowRight size={14} />
      </Link>
    </section>
  );
}
