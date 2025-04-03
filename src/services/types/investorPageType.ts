export interface InvestorBanner {
  description: string;
  desktopBannerImage: string;
  mobileBannerImage: string;
  status: number;
  title: string;
}

export interface ConsolidatedData {
  image: string;
  description: string;
  title: string;
  hoverImage: string;
}

export interface StandaloneData {
  image: string;
  description: string;
  title: string;
  hoverImage: string;
}

export interface Consolidated {
  data: ConsolidatedData[];
  heading: string;
  status: number;
}

export interface Standalone {
  data: StandaloneData[];
  heading: string;
  status: number;
}

export interface FinancialInfo {
  consolidated: Consolidated;
  standalone: Standalone;
  heading: string;
  status: number;
}

export interface GovernanceCategory {
  id: number;
  title: string;
}

export interface GovernanceSubSectionData {
  category: number;
  categoryTitle: string;
  id: number;
  isActive: number;
  link: string;
  page: string;
  title: string;
}

export interface GovernanceData {
  "Board of Directors & its Committees": GovernanceSubSectionData[];
  "Corporate Overview": GovernanceSubSectionData[];
  "Disclosures Under Regulation 46": GovernanceSubSectionData[];
  "Other Disclosures": GovernanceSubSectionData[];
  "Investor Contact": GovernanceSubSectionData[];
}

export interface InvestorGovernance {
  category: GovernanceCategory[];
  data: GovernanceData;
  heading: string;
  status: number;
}

export interface Insight {
  image: string;
  link: string;
  title: string;
}

export interface InvestorInsights {
  heading: string;
  status: number;
  insight: Insight[];
}

export interface Meta {
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogUrl: string;
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
  schemaData: string;
  twitterCard: string;
  metaRobots: string;
}

export interface InvestorPageData {
  banner: InvestorBanner;
  financialInfo: FinancialInfo;
  governance: InvestorGovernance;
  insights: InvestorInsights;
  meta: Meta;
}
