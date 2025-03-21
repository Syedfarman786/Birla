export interface MeetingPdf{
    id : number,
    pdf : string,
    title : string,
    externalLink : string,
    ext : string,
}

export interface MeetingsData{
    name : string,
    pdfs : MeetingPdf[]
}

export interface BoardMeetingData{
    isActive : number,
    slug : string,
    title : string,
    meetings : MeetingsData[],
}

export interface BoardMeeting{
    data : BoardMeetingData,
    message : string,
    status : number,
    template : string
}