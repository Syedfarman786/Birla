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

export interface BoardOfDirectorPage{
    firstCommittees : FirstCommittees[],
    firstDeparment : FirstDeparment,
}

export interface BoardDirector {
  data: BoardOfDirectorPage;
  message: string;
  status: number;
  template: string;
}