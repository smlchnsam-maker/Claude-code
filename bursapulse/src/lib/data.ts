import { companies } from "@/data/companies";
import { industries } from "@/data/industries";
import { digests } from "@/data/digests";
import { Company, Digest, Industry } from "@/lib/types";

export function getAllDigests(): Digest[] {
  return [...digests].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getFeaturedDigest(): Digest {
  return getAllDigests().find((d) => d.featured) ?? getAllDigests()[0];
}

export function getDigestBySlug(slug: string): Digest | undefined {
  return digests.find((d) => d.slug === slug);
}

export function getAllCompanies(): Company[] {
  return [...companies].sort((a, b) => a.name.localeCompare(b.name));
}

export function getCompanyBySlug(slug: string): Company | undefined {
  return companies.find((c) => c.slug === slug);
}

export function getAllIndustries(): Industry[] {
  return [...industries].sort((a, b) => a.name.localeCompare(b.name));
}

export function getIndustryBySlug(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}

export function getDigestsForCompany(companySlug: string): Digest[] {
  return getAllDigests().filter((d) => d.companySlug === companySlug);
}

export function getDigestsForIndustry(industrySlug: string): Digest[] {
  return getAllDigests().filter((d) => d.industrySlug === industrySlug);
}

export function getCompaniesForIndustry(industrySlug: string): Company[] {
  return getAllCompanies().filter((c) => c.industrySlug === industrySlug);
}
