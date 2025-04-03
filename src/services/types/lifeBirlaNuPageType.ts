export interface LifeBanner {
    description : string,
    desktopBannerImage : string,
    mobileBannerImage : string,
    status : number,
    title : string,
}

export interface Employees{
    title : string,
    video : string
}

export interface Testimonials{
    name : string,
    video : string,
    image : string,
    designation : string,
    type : string
}

export interface LifeEmployees {
    buttonLink : string,
    buttonName : string,
    employees : Employees[],
    heading : string,
    status : string,
    testimonials : Testimonials[],
}

export interface LifeInsight{
    title : string,
    image : string,
    description : string
}

export interface LifeFoundation {
    heading : string,
    insight : LifeInsight[],
    status : number
    description : string,
}

export interface LifeValues {
    description : string,
    image : string, 
    title : string
}

export interface LifeBenefits {
    heading : string,
    image : string,
    title : string,
    values : LifeValues[],
    description : string | null
}

export interface LifeCulture {
    heading : string,
    image : string,
    title : string,
    values : LifeValues[],
    description : string | null
}

export interface LifeDiversity {
    heading : string,
    image : string,
    title : string,
    values : LifeValues[],
    description : string | null
}

export interface LifeLeadership {
    heading : string,
    image : string,
    title : string,
    values : LifeValues[],
    description : string | null
}

export interface PeopleAtBirlaNu {
    benefits : LifeBenefits,
    culture : LifeCulture,
    diversity : LifeDiversity,
    leadership : LifeLeadership,
    heading : string,
    status : string,
    title : string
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

export interface LifeBirlaNu {
    banner : LifeBanner,
    employees : LifeEmployees
    foundation : LifeFoundation,
    peopleAtBirulaNu : PeopleAtBirlaNu,
    meta : Meta
}