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
};
