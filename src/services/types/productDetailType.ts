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

export interface ProductFeatures {
  status: number | string;
  heading: string;
  features: [];
}

export interface ProductBenefits {
  status: number | string;
  heading: string;
  benefits: { image: string; title: string }[];
}

export interface ProductCertificate {
  status: number | string;
  heading: string;
  certifications: [];
}

export interface ProductFaqs {
  status: number | string;
  heading: string;
  faqs: [];
}

export interface ProductVideo {
  status: number | string;
  heading: string;
  videos: { video: string; title: string }[];
}

export interface RelatedProduct {
  status: number | string;
  heading: string | null;
  products: {
    title: string;
    slug: string;
    thumbnail: string;
    label?: string | null;
    shortDescription: string;
  }[];
}

export interface ProductDetailDataItem {
  id: number;
  admin_id: number;
  category: number;
  subcategory: number;
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  thumbnail: string;
  technicalSpecification: string;
  label: string;
  thickness: string;
  sku: string;
  standardSpecification: string;

  sizeDetails: string | null;
  standardSpecificationDetails: string | null;
  areaOfUsageDetails: string | null;
  areaOfUsage: string;
  brochure: string | null;
  technicalDataSheet: string | null;
  externalButtonName: string | null;
  externalButtonLink: string | null;
  image1: string;
  image2: string;
  image3: string;
  image4: string;
  features: ProductFeatures;
  benefits: ProductBenefits;
  certifications: ProductCertificate;
  faqs: ProductFaqs;
  videos: ProductVideo;
  relatedProduct: RelatedProduct;
  isActive: number;
  createdAt: string;
  updatedAt: string;
  categoryTitle: string;
  subcategoryTitle: string;
  images: string[];
  meta: Meta;
  redirectSlug: string | null;
}

export interface ProductDetailData {
  data: ProductDetailDataItem;
  status: string;
  message: string;
  template: string;
}
