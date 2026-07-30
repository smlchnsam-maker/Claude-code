import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import { Digest } from "@/lib/types";
import { formatDate } from "@/lib/format";
import { getCompanyBySlug } from "@/lib/data";

export default function DigestCard({ digest }: { digest: Digest }) {
  const company = digest.companySlug ? getCompanyBySlug(digest.companySlug) : undefined;

  return (
    <Link
      href={`/reports/${digest.slug}`}
      className="block py-6 border-t border-border first:border-t-0 group"
    >
      <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-accent font-medium mb-2">
        {digest.verified && (
          <span className="inline-flex items-center gap-1 text-emerald-700">
            <BadgeCheck size={14} /> Sourced
          </span>
        )}
        <span>{digest.sourceDetail}</span>
        <span className="text-muted normal-case">· {formatDate(digest.date)}</span>
      </div>
      <h3 className="font-serif text-xl sm:text-2xl leading-snug group-hover:text-accent transition-colors">
        {digest.title}
      </h3>
      <p className="text-sm text-muted mt-2">
        {company ? `${company.name} (${company.ticker})` : "Sector digest"} ·{" "}
        {digest.readMinutes} min read
      </p>
    </Link>
  );
}
