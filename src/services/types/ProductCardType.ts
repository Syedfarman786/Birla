export interface Advantages {
  title: string;
  image: string;
  description: string;
}

export interface CategoryAdvantage {
  heading: string;
  status: string;
  advantages: Advantages[];
}

export interface Clients {
  title: string;
  image: string;
}

export interface CategoryClients {
  heading: string;
  status: string;
  clients: Clients[];
}

export interface Projects {
  title: string;
  image: string;
}

export interface CategoryProjects {
  heading: string;
  status: string;
  projects: Projects[];
}

export interface CategoryPromise {
  description: string;
  heading: string;
  status: string;
  video: string;
}

export interface CategorySubCategories {
  banner: string;
  description: string;
  shortDescription: string;
  slug: string;
  thumbnail: string;
  title: string;
}

export interface Testimonials {
  name: string;
  video: string;
  image: string;
  designation: string;
  type: string;
}

export interface CategoryTestimonials {
  heading: string;
  status: number;
  testimonials: Testimonials[];
}

export interface CategoryProducs {
  description: string;
  shortDescription: string;
  slug: string;
  thumbnail: string;
  title: string;
}

export interface ProductAndCategory {
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  thumbnail: string;
  banner: string | null;
  label?: string | null;
  template: string;
  externalLink?: string | null;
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

export interface Data {
  admin_id: number;
  advantage: CategoryAdvantage;
  bannerImage: string;
  clients: CategoryClients;
  created_at: string;
  description: string;
  homepage: number;
  id: string;
  isActive: number;
  projects: CategoryProjects;
  promise: CategoryPromise;
  shortDescription: string;
  slug: string;
  products: CategoryProducs[];
  subcategories: CategorySubCategories[];
  testimonials: CategoryTestimonials;
  productAndCategory: ProductAndCategory[];
  thumbnail: string;
  title: string;
  updated_at: string;
  meta: Meta;
}

export interface ProductAndCategoryResponse {
  title: string;
  slug: string;
  label?: string | null;
  shortDescription: string;
  description: string;
  productAndCategory: ProductAndCategory[];
}

export interface ProductCardTypeResponse {
  data: Data;
  status: number;
  message: string;
}
