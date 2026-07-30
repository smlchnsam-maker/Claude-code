export type Industry = {
  slug: string;
  name: string;
  nameLocal: string;
  description: string;
};

export type Company = {
  slug: string;
  name: string;
  ticker: string;
  industrySlug: string;
  index: "FBM KLCI" | "FBM70";
  summary: string;
};

export type SourceType = "Bursa Announcement" | "Market News";

export type Citation = {
  label: string;
  url: string;
};

export type Digest = {
  slug: string;
  title: string;
  companySlug?: string;
  industrySlug: string;
  source: SourceType;
  sourceDetail: string;
  date: string;
  excerpt: string;
  body: string[];
  readMinutes: number;
  featured?: boolean;
  /** True for digests grounded in real, cited sources rather than placeholder copy. */
  verified?: boolean;
  sources?: Citation[];
};
