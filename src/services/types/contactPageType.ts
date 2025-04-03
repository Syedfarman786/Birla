export interface ContactBanner {
    description : string,
    desktopBannerImage : string,
    mobileBannerImage : string,
    status : number,
    title : string,
}

export interface ContactFormInfo {
    contactFormImage : string,
    description : string,
    heading : string,
    status : number
}

export interface ContactInfo{
    cinNo : string,
    email : string,
    phone : string,
    status : number,
    tollFreeNo : string
}

export interface OfficeInfo {
    address : string,
    heading : string,
    image : string,
    map : string,
    status : number
}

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

export interface ContactUsPageData {
    banner : ContactBanner,
    contactFormInfo : ContactFormInfo,
    contactInfo : ContactInfo,
    officeInfo : OfficeInfo[],
    meta : Meta
}