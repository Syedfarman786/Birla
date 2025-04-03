export interface CSRSubSection{
    description : string,
    image : string,
    title : string,
    status : number
}

export interface CSRAboutSection{
    left : CSRSubSection,
    right : CSRSubSection
}

export interface CSRAbout {
    aboutImage : string,
    description :string,
    lastDescription : string,
    status : number,
    title : string,
    section : CSRAboutSection
}

export interface CSRBanner{
    description : string,
    desktopBannerImage : string,
    mobileBannerImage : string,
    status : number,
    title : string,
}

export interface CSRCommunitySections{
    description : string,
    heading : string,
    image : string,
    number :string,
    subtitle : string,
    status : number
}

export interface CSRCommunity{
    heading : string,
    status : number,
    sections : CSRCommunitySections[]
}

export interface CSRHealthSection{
    description : string,
    heading : string,
    image : string,
    number1 : string,
    number2 : string,
    subtitle1 : string,
    subtitle2 : string,
    status : number
}

export interface CSRHealth{
    heading : string,
    status : number,
    sections : CSRHealthSection[]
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

export interface CSRPageData{
    about : CSRAbout,
    banner : CSRBanner,
    community : CSRCommunity,
    health : CSRHealth,
    meta : Meta
}