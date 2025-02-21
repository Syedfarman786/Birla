"use client";
import React from "react";
import CommitteBanner from "./CommitteBanner";
import AboutPagePagination from "../AboutComponent/AboutPagePagination";
import BoardOfDirector from "./BoardOfDirector";
import CommitteTabSection from "./CommitteTabSection";
import Link from "next/link";
import { CommitteeInvestor } from "@/services/types/committeeInvestorPageType";
import { PageService } from "@/services/api/endpoints/pageService";
import { useParams } from "next/navigation";
// import "../about-us/style.css";
import "./style.css";

interface IPropsCommittee {
    committeeData?: CommitteeInvestor
}

const CommittePage = ({ committeeData }: IPropsCommittee) => {

    console.log(committeeData, "---------committeeData");

    const breadcrumbData = [
        { label: "Home" },
        { label: "Investor" },
        { label: "Committee Compositions", href: "/Committee Compositions" },
    ];

    return (
        <>
            <CommitteBanner heading={"Committee Composition"} />
            <AboutPagePagination items={breadcrumbData} />
            <BoardOfDirector boardData={committeeData?.data} />
            <CommitteTabSection committeePersonData={committeeData?.data} />
            <Link href="#" className="fixes-label">
                Reach us
            </Link>
        </>
    );
}

export default CommittePage;