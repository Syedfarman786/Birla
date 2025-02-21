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

export interface CommitteeSection{
    department : number,
    departmentSlug : string,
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

export interface OtherCommittees{
    "audit-committee" : CommitteeSection[]
    "corporate-social-responsibility-committee" : CommitteeSection[]
    "nomination-remuneration-cum-compensation-committee" : CommitteeSection[]
    "risk-management-committee" : CommitteeSection[]
    "stakeholders-relationship-committee" : CommitteeSection[]
}

export interface OtherDepartment{
    id : number,
    slug : string,
    title : string,
}

export interface CommitteePageData{
    firstCommittees : FirstCommittees[],
    firstDeparment : FirstDeparment,
    otherCommittees : OtherCommittees,
    otherDepartment : OtherDepartment[],
}

export interface CommitteeInvestor {
  data: CommitteePageData;
  message: string;
  status: number;
  template: string;
}
