import React from "react";
import { CommitteeDetail } from "@/services/types/committeeDetailPageType";
import CommitteBanner from "../CommitteeCompositionComponent/CommitteBanner";
import AboutPagePagination from "../AboutComponent/AboutPagePagination";
import BoardOfDetail from "./BoardOfDetail";
import "./style.css";

interface IPropsCommitteeDetailData {
    detailData: CommitteeDetail | null;
}

const CommitteInvestorDetailScreen = ({ detailData }: IPropsCommitteeDetailData) => {
    const WEB_BASE_URL = process.env.NEXT_PUBLIC_WEB_BASE_URL;

    const breadcrumbData = [
        { label: "Home", href: "/" },
        { label: "Investors", href: `${WEB_BASE_URL}/investor` },
        { label: "Board Of Director", href: `${WEB_BASE_URL}/investor/board-of-directors` },
        { label: detailData?.data.name },
    ];

    return (
        <>
            <CommitteBanner heading={detailData?.data.name} />
            <AboutPagePagination items={detailData?.data.slug === "avanti-birla" ? [] : breadcrumbData} />
            <BoardOfDetail informationDetail={detailData?.data} />
        </>
    );
}

export default CommitteInvestorDetailScreen;