"use client";
import React from "react";
import Link from "next/link";
import CommitteBanner from "@/components/CommitteeCompositionComponent/CommitteBanner";
import AboutPagePagination from "@/components/AboutComponent/AboutPagePagination";
import QuarterSec from "./QuarterSec";
import { BoardMeeting } from "@/services/types/boardMeetingPageType";
import "./style.css";

interface IPropsBoardMeeting{
    boardMeetingData ?: BoardMeeting
}

const CommitteInvestorDetailPage = ({boardMeetingData} : IPropsBoardMeeting) => {

    const WEB_BASE_URL = process.env.NEXT_PUBLIC_WEB_BASE_URL;

    const breadcrumbData = [
        { label: "Home", href: "/" },
        { label: "Investor", href: `${WEB_BASE_URL}/investor` },
        { label: boardMeetingData?.data.title, },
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