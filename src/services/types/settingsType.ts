export interface FooterSection{
    clickable : number,
    id : string,
    link : string,
    megamenu : number,
    mid : number,
    name : string
}

export interface SubMenu{
    id : string,
    name : string,
    link : string,
    megamenu : number,
    clickable : number
}

export interface SubHeader{
    id : number,
    mid : number,
    name : string,
    link : string,
    clickable : number,
    megamenu : number,
    description : string,
    thumbnail : string,
    submenu1 : SubMenu[],
    submenu2 : SubMenu[],
    submenu3 : SubMenu[],
    submenu4 : SubMenu[],
}

export interface HeaderSection{
    clickable : number,
    id : string,
    link : string,
    megamenu : number,
    mid : number,
    name : string
    children : SubHeader[],
}

export interface Scripts{
    body : string | null,
    css : string | null,
    footer : string | null,
    header : string | null,
    js : string | null,
}

export interface Social{
    facebook : string,
    instagram : string,
    linkedin : string ,
    whatsapp : string,
    twitter : string,
    youtube : string,
}

export interface SettingsData{
    copyright : string,
    favicon : string,
    footer1 : FooterSection[],
    footer3 : FooterSection[],
    footerLogo : string,
    header : HeaderSection[],
    reachUsButtonLink : string,
    reachUsButtonName : string,
    scripts : Scripts,
    social : Social,
    websiteLogo : string,
    websiteLogo2 : string,
    websiteName : string,
    footerDescription : string,
    footerAddress : string,
    cinNo : string,
    mobileNumber : string,
    tollFreeNumber : string,
    mailAddress : string,
}

export interface Settings{
    data : SettingsData,
    message : string,
    status : number
}