export interface InvestorSubSection{
    address : string,
    designation : string,
    email1 : string,
    email2 : string,
    id : number,
    name : string,
    phone1 : string,
    phone2 : string,
    thumbnail : string
}

export interface InvestorSection3{
    heading : string,
    investors : InvestorSubSection[],
    status : number
}

export interface InvestorLeft{
    description : string,
}

export interface InvestorRight{
    address : string,
    email : string,
    phone : string,
    title : string
}

export interface InvestorSection2{
    left : InvestorLeft,
    right : InvestorRight,
    status : string
}

export interface InvestorSection1{
    heading : string,
    status : number,
    investors : InvestorSubSection[]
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

export interface InvestorPageData{
    isActive : number,
    section1 : InvestorSection1,
    section2 : InvestorSection2,
    section3 : InvestorSection3,
    slug : string,
    title : string,
    meta : Meta
}

export interface InvestorContactData{
    data : InvestorPageData,
    message : string,
    status : number,
    template : string,
}