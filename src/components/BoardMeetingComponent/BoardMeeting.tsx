"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import CommitteBanner from "@/components/CommitteeCompositionComponent/CommitteBanner";
import AboutPagePagination from "@/components/AboutComponent/AboutPagePagination";
import QuarterSec from "./QuarterSec";
import { PageService } from "@/services/api/endpoints/pageService";
import { useParams } from "next/navigation";
// import { Router } from "next/router";
import { useRouter } from "next/navigation";
import { BoardMeeting } from "@/services/types/boardMeetingPageType";
import "./style.css";

interface IPropsBoardMeeting{
    boardMeetingData ?: BoardMeeting
}

const CommitteInvestorDetailPage = ({boardMeetingData} : IPropsBoardMeeting) => {

    // console.log(typeof(boardMeetingData), "-----------boardMeeting")

    // const params = useParams()
    // const router = useRouter();
    // const boardMeeting = params["board-meeting"] as string;
    // console.log(boardMeeting, "---------slug");

    // const [boardMeetingData, setBoardMeetingData] = useState<BoardMeeting | null>(null);

    // const getBoardMeetingData = async () => {
    //     const response = await PageService.getPageContent<BoardMeeting>(`/investor/${boardMeeting}`);
    //     console.log(response, "------------response");
    //     setBoardMeetingData(response);

    //     if(response.status == 400){
    //         router.push("/investor");
    //     }
    // }
    // useEffect(() => {
    //     getBoardMeetingData();
    // }, [])

    const breadcrumbData = [
        { label: "Home" },
        { label: "Investor" },
        { label: boardMeetingData?.data.title, href: "/2024 Board Meeting" },
    ];

    return (
        <>
            <CommitteBanner heading={boardMeetingData?.data.title} />
            <AboutPagePagination items={breadcrumbData} />
            <QuarterSec quarterData={boardMeetingData?.data.meetings} />
            <Link href="#" className="fixes-label">
                Reach us
            </Link>
        </>
    );
}

export default CommitteInvestorDetailPage;