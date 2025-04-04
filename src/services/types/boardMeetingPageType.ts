export interface MeetingPdf {
  id: number;
  pdf: string;
  title: string;
  externalLink: string;
  ext: string;
}

export interface MeetingsData {
  name: string;
  pdfs: MeetingPdf[];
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

export interface BoardMeetingData {
  isActive: number;
  slug: string;
  title: string;
  meetings: MeetingsData[];
  meta: Meta;
}

export interface BoardMeeting {
  data: BoardMeetingData;
  message: string;
  status: number;
  template: string;
}
