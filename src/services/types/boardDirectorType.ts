export interface FirstCommittees{
    department : number,
    departmentTitle : string,
    description : string,
    designation : string,
    din : string,
    displayOrder : number,
    id : number,
    isActive : number,
    name : string,
    position : string,
    shortDescription : string,
    slug : string,
    thumbnail : string
}

export interface FirstDeparment{
    id :number,
    title : string,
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

export interface BoardOfDirectorPage{
    firstCommittees : FirstCommittees[],
    firstDeparment : FirstDeparment,
     meta : Meta
}

export interface BoardDirector {
  data: BoardOfDirectorPage;
  message: string;
  status: number;
  template: string;
}