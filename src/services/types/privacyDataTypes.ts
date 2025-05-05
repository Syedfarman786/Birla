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

export interface PrivacyDataItem {
    id : number;
    admin_id : number;
    title : string;
    slug : string;
    description : string;
    isActive : number;
    createdAt : string;
    updatedAt : string;
    meta : Meta;
}

export interface PrivacyData {
    data : PrivacyDataItem;
    status : string;
    message : string;
    template : string;
}