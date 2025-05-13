export interface Meta {
    metaTitle : string,
    metaDescription : string,
    canonicalUrl : string,
    ogTitle : string,
    ogDescription: string,
    ogImage : string,
    ogUrl : string,
    twitterTitle : string,
    twitterDescription : string,
    twitterImage : string,
    schemaData : string,
    twitterCard : string,
    metaRobots : string,
}

export interface ProductFeatures{
    status : number;
    heading : string;
    features : [];
}

export interface ProductBenefits{
    status : number;
    heading : string;
    benefits : [];
}

export interface ProductCertificate{
    status : number;
    heading : string;
    certifications : [];
}

export interface ProductFaqs{
    status : number;
    heading : string;
    faqs : [];
}

export interface ProductVideo{
    status : number;
    heading : string;
    videos : [];
}

export interface ProductDetailDataItem{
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
    areaOfUsage: string;
    brochure: string;
    technicalDataSheet: string;
    image1: string;
    image2: string;
    image3: string;
    image4: string;
    features: ProductFeatures;
    benefits: ProductBenefits;
    certifications: ProductCertificate;
    faqs: ProductFaqs;
    videos: ProductVideo;
    isActive: number;
    createdAt: string;
    updatedAt: string;
    categoryTitle: string;
    subcategoryTitle: string;
    images: string[];
    meta : Meta;
}

export interface ProductDetailData{
    data : ProductDetailDataItem;
    status : string;
    message : string;
    template : string;
} 