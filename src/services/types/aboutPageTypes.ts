export interface Banner{
    status : number,
    title : string,
    description : string,
    desktopBannerImage : string,
    mobileBannerImage : string, 
}

export interface WhoWeAre {
    status : number,
    heading : string,
    description : string,
    images : [], 
}

export interface CompanyProfileData{
    status : number,
    heading : string,
    leadership : Leadership,
    journey : Journey,
    team : Team,
    brandStory : BrandStory,
}

export interface Leaders{
    name : string,
    designation : string,
    description : string,
    image : string
}

export interface Leadership{
    status : number,
    heading : string,
    leaders : Leaders[]
}

export interface Journey{
    status : number,
    heading : string,
    list : JourneyList[],
}

export interface JourneyList{
    name : string,
    image : string,
    description : string,
}

export interface TeamList{
    name : string,
    image : string,
    designation : string,
    externalLink : string
}

export interface Team{
    status : number,
    heading : string,
    list : TeamList[]
}

export interface BrandStory{
    status : number,
    heading : string,
    description : string,
    image : string,
}

export interface Value{
    status : number,
    heading : string,
    vision : Vision,
    mission : Mission,
    value : Value,
    description : string,
    image : string,
}
 
export interface Vision{
    heading : string,
    image : string,
    description : string,
}

export interface Mission{
    heading : string,
    image : string,
    description : string;
}

export interface SubValue{
    heading : string,
    image : string,
    description : string,
}

export interface Banners {
    title : string,
    description : string,
    buttonName : string,
    buttonUrl : string,
    bannerImage : string
    mobileBannerImage : string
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

export interface AboutPageData {
    banner : Banner,
    banners : Banners[],
    whoWeAre : WhoWeAre,
    companyProfile : CompanyProfileData,
    value : Value,
    meta : Meta
}