export interface Products{
    title : string,
    slug : string,
    shortDescription : string,
    description : string,
    thumbnail : string
}

export interface SubCategoryData{
    id: number,
    admin_id : number,
    category_id : number,
    title : string,
    slug : string,
    shortDescription : string,
    description : string,
    thumbnailImage : string,
    bannerImage : string,
    isActive : number,
    created_at : string,
    updated_at : string,
    categoryTitle : string,
    products : Products[],
}

export interface SubCategoryResponse{
    data : SubCategoryData,
    status : number,
    message : string
}