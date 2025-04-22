import React from "react";
import CommitteBanner from "./CommitteBanner";
import AboutPagePagination from "../AboutComponent/AboutPagePagination";
import CommitteTabSection from "./CommitteTabSection";
import { CommitteeInvestor } from "@/services/types/committeeInvestorPageType";
import "./style.css";

interface IPropsCommittee {
    committeeData?: CommitteeInvestor
}

const CommittePage = ({ committeeData }: IPropsCommittee) => {

    const WEB_BASE_URL = process.env.NEXT_PUBLIC_WEB_BASE_URL;

    const breadcrumbData = [
        { label: "Home", href : "/" },
        { label: "Investors" , href : `${WEB_BASE_URL}/investor`},
        { label: "Committee Compositions" },
    ];

    return (
        <>
            <CommitteBanner heading={"Committee Composition"} />
            <AboutPagePagination items={breadcrumbData} />
            <CommitteTabSection committeePersonData={committeeData?.data} />
        </>
    );
}

export default CommittePage;