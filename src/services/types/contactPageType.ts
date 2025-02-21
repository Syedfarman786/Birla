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

export interface ContactUsPageData {
    banner : ContactBanner,
    contactFormInfo : ContactFormInfo,
    contactInfo : ContactInfo,
    officeInfo : OfficeInfo[],
}