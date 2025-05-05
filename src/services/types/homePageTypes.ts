export interface Banner {
    title : string,
    description : string,
    buttonName : string,
    buttonUrl : string,
    bannerImage : string
    mobileBannerImage : string
}

export interface Features {
    status : number,
    title : string,
    description : string,
    image : string,
}

export interface Products { 
    title : string,
    slug : string,
    shortDescription : string,
    thumbnail : string,
    externalLink : string,
}

export interface About {
    status : number,
    heading : string,
    awardImage1 : string,
    awardImage2 : string,
    awardImage3 : string,
    awardImages : [],
    sectionDescription : string,
    sections : Section[],
}

export interface Section {
    name : string,
    description : string,
    image : string
}

export interface Projects {
    title : string,
    thumbnail ?: string,
    image ?: string,
}

export interface CSR {
    status : string,
    heading : string,
    description : string,
    image : string
}

export interface News {
    title : string,
    slug : string,
    shortDescription : string,
    thumbnail : string,
    link : string,
    date : string,
}

export interface Newsroom {
    pin : News,
    news : News[]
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

export interface AnnouncementBanner {
    status : number,
    desktopBanner : string,
    mobileBanner : string,
}

export interface HomePageData {
    banner : Banner[],
    features : { features: Features[], status: number },
    products : Products[],
    about : About,
    projects : Projects[],
    csr : CSR
    newsroom : Newsroom,
    announcementBanner : AnnouncementBanner,
    meta : Meta
}