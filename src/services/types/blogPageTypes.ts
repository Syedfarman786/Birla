export interface Data {
    id : number,
    admin_id : number,
    category : number,
    title : string,
    slug : string,
    shortDescription : string,
    description : string,
    author : string,
    thumbnail : string,
    isActive : number,
    created_at : string,
    updated_at : string,
    categoryTitle : string
}

export interface Pagination{
    total : number,
    perPage : number,
    currentPage : number,
    lastPage : number,
    from : number,
    to : number
}

export interface BlogCommitment{
    button : string,
    buttonLink : string,
    description : string,
    heading : string,
    image : string,
    status : number,
    title : string
}

export interface BlogCMS{
    commitment : BlogCommitment,
    description : string,
    desktopBannerImage : string,
    mobileBannerImage : string,
    status : number,
    title : string
}

export interface BlogPageData{
    cms : BlogCMS,
    data : Data[],
    pagination : Pagination
    status : number,
    message : string
}