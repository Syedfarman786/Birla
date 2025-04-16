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

export interface CommitteeDetailData{
    admin_id : number,
    created_at : string,
    department : number,
    departmentTitle : string,
    description : string,
    designation : string,
    din : string,
    displayOrder : string,
    id : number,
    isActive: number,
    name : string,
    position : string,
    shortDescription : string,
    slug : string,
    thumbnail : string,
    updated_at : string,
    pageHeading : string,
    meta : Meta
}

export interface CommitteeDetail{
    message : string,
    status : number,
    template : string,
    data : CommitteeDetailData,
}