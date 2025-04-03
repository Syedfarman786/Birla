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

export interface NewsroomCMSData{
    title : string,
    description : string,
    desktopBannerImage : string,
    mobileBannerImage : string,
    heading : string,
    phoneNumber : string,
    email : string,
    status : number,
    meta : Meta
}

export interface NewsroomNewsData{
    id : number,
    admin_id : number,
    title : string,
    slug : string,
    shortDescription : string,
    description : string,
    thumbnail : string,
    isActive : number,
    homepage : number,
    pinImage : string,
    link : string,
    created_at : string,
    updated_at : string,
    date : string
}

export interface NewsroomResourceLibraryData{
    id : number,
    admin_id : number,
    title : string,
    pdf : string,
    thumbnail : string,
    isActive : number,
    created_at : string,
    updated_at : string
}

export interface YearData{
    date : string,
    pdf : string,
    shortDescription : string,
    title : string
}

export interface NewsroomPressReleaseData{
    year : YearData[]
}

export interface NewsroomPressRelease {
    data : NewsroomPressReleaseData
    message : string,
    status : number
}

export interface NewsroomPagination {
    total : number,
    perPage : number,
    currentPage: number,
    lastPage : number,
    from : string | null,
    to : string | null
}

export interface NewroomCMS{
    data : NewsroomCMSData,
    status : number,
    message : string
}

export interface NewroomPressRelease{
    data : NewsroomPressRelease[],
    pagination : NewsroomPagination,
    status : number,
    message : string,
}

export interface NewsroomNews {
    data : NewsroomNewsData[],
    pagination : NewsroomPagination,
    status : number,
    message : string,
}

export interface NewsroomResourceLibrary {
    data : NewsroomResourceLibraryData[],
    pagination : NewsroomPagination,
    status : number,
    message : string,
}