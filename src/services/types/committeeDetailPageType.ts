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
    updated_at : string
}

export interface CommitteeDetail{
    message : string,
    status : number,
    template : string,
    data : CommitteeDetailData,
}