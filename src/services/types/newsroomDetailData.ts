export interface NewsroomNewsDetailData{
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
    bannerImage : string,
    link : string,
    date : string,
    created_at : string,
    updated_at : string,
}

export interface NewsroomDetailNews {
    data : NewsroomNewsDetailData,
    status : number,
    message : string,
}