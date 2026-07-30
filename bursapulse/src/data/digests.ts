import { Digest } from "@/lib/types";

// NOTE: Most digests below are illustrative sample content for prototyping
// the product experience — they are not derived from real Bursa Malaysia
// filings or real market news. Digests marked `verified: true` are the
// exception: they are grounded in real, cited reporting (gathered via web
// search, since this environment cannot run a live scraper — see the
// pipeline README). Even verified digests are AI-generated summaries of
// secondary reporting, not primary filings, and should not be treated as
// investment research.

export const digests: Digest[] = [
  {
    slug: "maybank-q1-2026-results-digest",
    title: "Maybank: 1Q26 net profit dips 4% to RM2.48bil as trading income slows, NIM still expands",
    companySlug: "maybank",
    industrySlug: "financials",
    source: "Market News",
    sourceDetail: "The Edge Malaysia, Bernama, The Star",
    date: "2026-05-28",
    excerpt:
      "Net profit fell 4% year-on-year to RM2.48 billion as non-interest income from trading and fees dropped sharply, even as net interest margin widened and costs came down.",
    body: [
      "Maybank posted net profit of RM2.48 billion for the first quarter ended 31 March 2026, down from RM2.58 billion a year earlier — a 4% decline driven by a 47% drop in other operating income (fees and trading gains) in tougher markets, which offset growth in core lending income.",
      "Net interest income still grew 3.2% year-on-year, and net interest margin improved to 2.14% from 2.04%, helped by a lower-cost funding mix and a higher current account/savings account (CASA) ratio of 41.1%.",
      "Cost discipline held: operating expenses fell 5.3% year-on-year and 3.1% quarter-on-quarter, even with continued technology investment. Asset quality stayed steady, with gross impaired loans at 1.34% and loan loss coverage at 104.4%.",
      "Return on equity came in at 11.2% for the quarter, against a full-year target of at least 11.8% — a gap that puts pressure on the non-interest income lines to recover over the rest of the year.",
    ],
    readMinutes: 3,
    featured: true,
    verified: true,
    sources: [
      { label: "Maybank dips 4%, banking stocks retreat as investors digest soft quarter — The Edge Malaysia", url: "https://theedgemalaysia.com/node/805238" },
      { label: "BERNAMA — Maybank Posts Net Profit Of RM2.48 Bln In 1Q", url: "https://bernama.com/en/news.php?id=2562302" },
      { label: "Maybank records net profit of RM2.48bil in 1Q — The Star", url: "https://www.thestar.com.my/business/business-news/2026/05/28/maybank-records-net-profit-of-rm248bil-in-1q" },
    ],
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
    slug: "cimb-fy2025-results-dividend-digest",
    title: "CIMB Group: FY2025 net profit rises to RM7.9bil, second interim dividend of 20.35 sen declared",
    companySlug: "cimb-group",
    industrySlug: "financials",
    source: "Market News",
    sourceDetail: "CIMB Newsroom, The Edge Malaysia",
    date: "2026-02-27",
    excerpt:
      "Full-year net profit rose 1.7% to RM7.9 billion with ROE at 11.3%, and the group declared a second interim dividend of 20.35 sen, taking the full-year payout to 47.1 sen per share.",
    body: [
      "For the financial year ended 31 December 2025, CIMB Group Holdings reported net profit of RM7.9 billion, up 1.7% year-on-year, with profit before tax up 2.7% to RM10.7 billion. Earnings per share came in at 73.1 sen and return on equity was 11.3%.",
      "The board declared a second interim dividend of 20.35 sen per share, bringing the total dividend for the year to 47.1 sen per share. The dividend has an ex-date of 16 March 2026 and is payable on 27 March 2026.",
      "Looking ahead, CIMB reiterated FY2026 guidance of ROE in the 11.0%–11.5% range, constant-currency asset growth of 5%–7%, cost-to-income ratio below 47%, loan loss charge of 25–35 basis points, and a CET1 ratio at or above 14.0% — the benchmarks worth tracking against each quarterly print this year.",
    ],
    readMinutes: 2,
    verified: true,
    sources: [
      { label: "CIMB delivers net profit of RM7.9 billion with ROE at 11.3% — CIMB Newsroom", url: "https://www.cimb.com/en/newsroom/2026/cimb-delivers-net-profit-of-rm7-9-billion-with-roe-at-11-3-percent-strengthens-long-term-value-creation-for-shareholders.html" },
      { label: "CIMB's 4Q net profit rises by 6.6%, declares 20.35 sen dividend — The Edge Malaysia", url: "https://theedgemalaysia.com/node/794328" },
    ],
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
    slug: "financials-sector-q1-2026-roundup-digest",
    title: "Sector round-up: Malaysian banks' 1Q26 season — margins held, non-interest income was the swing factor",
    industrySlug: "financials",
    source: "Market News",
    sourceDetail: "Sector Digest — aggregated from company filings coverage",
    date: "2026-05-29",
    excerpt:
      "Across Maybank, Public Bank and CIMB's most recent results, net interest margins and loan growth stayed resilient; the bigger swing came from non-interest income and how each bank's guidance held up against it.",
    body: [
      "This is an auto-generated roll-up of the company-level digests tagged to the Financials industry page — this is what an aggregated sector view would look like once more bank names are added.",
      "Maybank's 1Q26 net profit fell 4% to RM2.48bil as trading and fee income dropped sharply, even though net interest margin widened to 2.14% and costs fell — a reminder that for the bigger regional franchises, non-interest income volatility can outweigh steady core-lending trends in a single quarter.",
      "Public Bank's 1Q26 net profit rose a slim 0.4% to RM1.75bil, with loan growth (5.7% annualised) outpacing deposit growth (5.3%) — SME, residential property and hire purchase financing led the mix, consistent with its traditionally conservative, retail-heavy book.",
      "CIMB's most recent full-year (FY2025) results showed net profit up 1.7% to RM7.9bil with ROE at 11.3%, alongside a second interim dividend of 20.35 sen. Its FY2026 guidance band (ROE 11.0%–11.5%, cost-to-income below 47%) is a useful yardstick as its own quarterly prints land through the year.",
    ],
    readMinutes: 3,
    verified: true,
    sources: [
      { label: "Maybank dips 4%, banking stocks retreat as investors digest soft quarter — The Edge Malaysia", url: "https://theedgemalaysia.com/node/805238" },
      { label: "Public Bank Saw 1Q26 Net Profit Rise Slightly To RM1.75 Billion — BusinessToday", url: "https://www.businesstoday.com.my/2026/05/14/public-bank-saw-1q26-net-profit-rise-slightly-to-rm1-75-billion/" },
      { label: "CIMB delivers net profit of RM7.9 billion with ROE at 11.3% — CIMB Newsroom", url: "https://www.cimb.com/en/newsroom/2026/cimb-delivers-net-profit-of-rm7-9-billion-with-roe-at-11-3-percent-strengthens-long-term-value-creation-for-shareholders.html" },
    ],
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
    slug: "public-bank-q1-2026-results-digest",
    title: "Public Bank: 1Q26 net profit edges up to RM1.75bil, loan growth outpaces deposits",
    companySlug: "public-bank",
    industrySlug: "financials",
    source: "Market News",
    sourceDetail: "BusinessToday, MarketScreener",
    date: "2026-05-14",
    excerpt:
      "Net profit rose a modest 0.4% to RM1.75 billion, with SME, residential-property and hire-purchase financing all growing faster than the loan book overall — though both revenue and EPS came in slightly below analyst estimates.",
    body: [
      "Public Bank reported pre-tax profit of RM2.32 billion and net profit attributable to shareholders of RM1.75 billion for the first quarter ended 31 March 2026, up 0.1% and 0.4% year-on-year respectively. EPS was RM0.091, against RM0.09 a year earlier, on revenue of RM3.60 billion (+1.0%).",
      "Both revenue and EPS came in slightly below analyst estimates — revenue missed by 2.6% and EPS by 3.7% — a gap worth watching into the next quarter rather than a one-off flag.",
      "Total loans reached RM452.1 billion, growing at an annualised 5.7% pace versus 5.3% annualised deposit growth. Growth was led by domestic SME financing (+11.2% annualised), residential property financing (+4.4%) and hire purchase financing (+8.4%) — segments where Public Bank already holds leading market shares of 19.0%, 20.1% and 33.1% respectively.",
    ],
    readMinutes: 2,
    verified: true,
    sources: [
      { label: "Public Bank Saw 1Q26 Net Profit Rise Slightly To RM1.75 Billion — BusinessToday", url: "https://www.businesstoday.com.my/2026/05/14/public-bank-saw-1q26-net-profit-rise-slightly-to-rm1-75-billion/" },
      { label: "Public Bank Berhad Reports Earnings Results for the First Quarter Ended March 31, 2026 — MarketScreener", url: "https://www.marketscreener.com/news/public-bank-berhad-reports-earnings-results-for-the-first-quarter-ended-march-31-2026-ce7f5bdddb89f520" },
    ],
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
