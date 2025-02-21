export interface BlogData {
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
    categoryTitle : string,
}

export interface LatestBlogData {
    admin_id : number,
    author : string,
    category : number,
    categoryTitle : string,
    created_at : string,
    description : string,
    id : number,
    isActive : number,
    shortDescription : string,
    slug : string,
    thumbnail : string,
    title : string,
    updated_at : string,
    readingTime : string
}

export interface RelatedBlogData {
    admin_id : number,
    author : string,
    category : number,
    categoryTitle : string,
    created_at : string,
    description : string,
    id : number,
    isActive : number,
    shortDescription : string,
    slug : string,
    thumbnail : string,
    title : string,
    updated_at : string,
}

export interface BlogDetailData {
    blog : BlogData
    latestBlogs : LatestBlogData[],
    relatedBlogs : RelatedBlogData[],   
}

export interface BlogDetailResponse{
    data : BlogDetailData
    message : string,
    status : number
}