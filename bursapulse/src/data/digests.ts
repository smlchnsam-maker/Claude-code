import { Digest } from "@/lib/types";

// NOTE: All digests below are illustrative sample content for prototyping
// the product experience. They are not derived from real Bursa Malaysia
// filings or real market news, and should not be treated as investment
// research or factual company disclosures.

export const digests: Digest[] = [
  {
    slug: "maybank-q2-results-digest",
    title: "Maybank: quarterly results show steady loan growth, net interest margin holds up",
    companySlug: "maybank",
    industrySlug: "financials",
    source: "Bursa Announcement",
    sourceDetail: "Quarterly Report — Sample Digest",
    date: "2026-07-28",
    excerpt:
      "Group loan growth stayed ahead of the sector average this quarter, with the regional Indonesia and Singapore units contributing a larger share of earnings.",
    body: [
      "This is a sample digest illustrating how BursaPulse would summarise a Bursa Malaysia quarterly announcement in plain language.",
      "In a real deployment, this section would be generated from the company's actual quarterly report filed on Bursa Malaysia, covering net interest margin, loan growth, asset quality and segment performance.",
      "A short 'why it matters' section would follow, contextualising the result against consensus expectations and the company's own guidance.",
    ],
    readMinutes: 3,
    featured: true,
  },
  {
    slug: "tenaga-tariff-review-digest",
    title: "Tenaga Nasional: regulator opens next regulatory period tariff review",
    companySlug: "tenaga-nasional",
    industrySlug: "utilities",
    source: "Bursa Announcement",
    sourceDetail: "Regulatory Announcement — Sample Digest",
    date: "2026-07-27",
    excerpt:
      "The Energy Commission has opened consultation on the next regulatory period, a recurring event that shapes allowed returns for the national utility.",
    body: [
      "Sample digest: in production this would summarise the actual regulatory filing and cross-reference prior regulatory periods for context.",
      "Key line items to track would include the allowed base tariff, capex recovery mechanism and any fuel cost pass-through adjustments.",
    ],
    readMinutes: 2,
  },
  {
    slug: "ihh-healthcare-expansion-digest",
    title: "IHH Healthcare: new hospital wing announced for Klang Valley campus",
    companySlug: "ihh-healthcare",
    industrySlug: "health-care",
    source: "Market News",
    sourceDetail: "The Edge Malaysia — Sample Digest",
    date: "2026-07-26",
    excerpt:
      "A capacity expansion at one of the group's flagship Malaysian hospitals points to continued investment in premium healthcare capacity.",
    body: [
      "Sample digest summarising a hypothetical news report about capacity expansion.",
      "A real version would extract capex guidance, expected completion date and incremental bed count from the source article or company statement.",
    ],
    readMinutes: 2,
  },
  {
    slug: "press-metal-smelter-utilisation-digest",
    title: "Press Metal: smelter utilisation stays near full capacity into Q3",
    companySlug: "press-metal",
    industrySlug: "basic-materials",
    source: "Market News",
    sourceDetail: "Bernama — Sample Digest",
    date: "2026-07-25",
    excerpt:
      "Management commentary points to smelters running near full utilisation, with aluminium price movements remaining the key swing factor for margins.",
    body: [
      "Sample digest illustrating how commodity-linked companies would get a pricing-context callout alongside the operational update.",
    ],
    readMinutes: 2,
  },
  {
    slug: "axiata-tower-monetisation-digest",
    title: "Axiata: edotco tower monetisation update flagged in latest briefing",
    companySlug: "axiata-group",
    industrySlug: "telecommunications",
    source: "Bursa Announcement",
    sourceDetail: "Corporate Update — Sample Digest",
    date: "2026-07-24",
    excerpt:
      "Group-level deleveraging remains a recurring theme, with tower asset monetisation cited as one lever alongside operating unit performance.",
    body: [
      "Sample digest. A live version would track debt-to-EBITDA trends across the group's regional opcos alongside this kind of corporate update.",
    ],
    readMinutes: 3,
  },
  {
    slug: "cimb-dividend-declaration-digest",
    title: "CIMB Group: interim dividend declared, payout ratio maintained",
    companySlug: "cimb-group",
    industrySlug: "financials",
    source: "Bursa Announcement",
    sourceDetail: "Dividend Announcement — Sample Digest",
    date: "2026-07-23",
    excerpt:
      "The interim dividend continues the group's stated payout policy, with the ex-date and entitlement date flagged for shareholders.",
    body: [
      "Sample digest showing how dividend announcements would be structured: amount per share, ex-date, payment date and yield context.",
    ],
    readMinutes: 1,
  },
  {
    slug: "inari-amertron-orders-digest",
    title: "Inari Amertron: RF segment order visibility extends into next quarter",
    companySlug: "inari-amertron",
    industrySlug: "technology",
    source: "Market News",
    sourceDetail: "The Star Biz — Sample Digest",
    date: "2026-07-22",
    excerpt:
      "Commentary from the group points to steady order visibility in its radio-frequency segment, with the optoelectronics segment described as more mixed.",
    body: [
      "Sample digest. A production version would separate segment commentary (RF vs. optoelectronics vs. testing) and track utilisation trends quarter over quarter.",
    ],
    readMinutes: 2,
  },
  {
    slug: "sime-darby-property-launch-digest",
    title: "Sime Darby Property: new township phase launched in southern corridor",
    companySlug: "sime-darby-property",
    industrySlug: "real-estate",
    source: "Market News",
    sourceDetail: "Malaysian Reserve — Sample Digest",
    date: "2026-07-21",
    excerpt:
      "A new launch phase adds to the group's unbilled sales pipeline, with take-up rates the key metric to watch over the following quarters.",
    body: [
      "Sample digest illustrating a property launch summary: gross development value, take-up rate at launch, and product mix.",
    ],
    readMinutes: 2,
  },
  {
    slug: "financials-sector-outlook-digest",
    title: "Sector outlook: Malaysian banks head into second-half results season",
    industrySlug: "financials",
    source: "Market News",
    sourceDetail: "Sector Digest — Sample",
    date: "2026-07-29",
    excerpt:
      "A sector-level roll-up of what to watch across the banking names ahead of second-half reporting: margins, loan growth and provisioning trends.",
    body: [
      "Sample sector digest. In production this would be generated by aggregating the latest company-level digests tagged to the Financials industry page.",
    ],
    readMinutes: 3,
  },
  {
    slug: "healthcare-sector-capacity-digest",
    title: "Sector outlook: private hospital capacity expansion continues across Klang Valley",
    industrySlug: "health-care",
    source: "Market News",
    sourceDetail: "Sector Digest — Sample",
    date: "2026-07-20",
    excerpt:
      "Multiple operators are adding beds in the Klang Valley this cycle, a trend worth tracking against occupancy rates and staffing costs.",
    body: [
      "Sample sector digest rolling up healthcare-tagged company updates into a single industry view.",
    ],
    readMinutes: 2,
  },
  {
    slug: "public-bank-asset-quality-digest",
    title: "Public Bank: asset quality metrics remain among the sector's strongest",
    companySlug: "public-bank",
    industrySlug: "financials",
    source: "Bursa Announcement",
    sourceDetail: "Quarterly Report — Sample Digest",
    date: "2026-07-19",
    excerpt:
      "Gross impaired loan ratio stayed well below the industry average this quarter, consistent with the group's historically conservative underwriting.",
    body: [
      "Sample digest. A production version would chart the gross impaired loan ratio against the past eight quarters and peer banks.",
    ],
    readMinutes: 2,
  },
  {
    slug: "maxis-5g-rollout-digest",
    title: "Maxis: 5G network rollout milestones reiterated in latest update",
    companySlug: "maxis",
    industrySlug: "telecommunications",
    source: "Market News",
    sourceDetail: "The Edge Malaysia — Sample Digest",
    date: "2026-07-18",
    excerpt:
      "Coverage milestones for the national 5G network remain on track, with commentary on wholesale arrangements under the dual-network model.",
    body: [
      "Sample digest covering network rollout milestones and the wholesale/reseller commentary relevant to Malaysia's dual 5G network structure.",
    ],
    readMinutes: 2,
  },
];
