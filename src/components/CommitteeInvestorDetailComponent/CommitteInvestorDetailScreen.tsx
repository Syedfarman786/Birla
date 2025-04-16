"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { PageService } from "@/services/api/endpoints/pageService";
import { CommitteeDetail } from "@/services/types/committeeDetailPageType";
import CommitteBanner from "../CommitteeCompositionComponent/CommitteBanner";
import AboutPagePagination from "../AboutComponent/AboutPagePagination";
import BoardOfDetail from "./BoardOfDetail";
import { usePageContent } from "@/utils/hooks/usePageContent";
import NotFound from "@/app/[...not-found]/page";

interface IPropsCommitteeDetailData{
    detailData : CommitteeDetail | null;
}

const CommitteInvestorDetailScreen = ({detailData} : IPropsCommitteeDetailData) => {
    const params = useParams();
    const router = useRouter();
    const subCommittee = params.committeInvestorDetail as string;
    const committee = params.slug as string;
    // console.log(params, "--------params")
    const WEB_BASE_URL = process.env.NEXT_PUBLIC_WEB_BASE_URL;

    // const { data } = usePageContent(`/investor/${committee}/${subCommittee}`);
    // const [subCommitteeData, setSubCommitteeData] = useState<CommitteeDetail | null>(null)

    // const getInvestorDetailData = async() => {
    //     const response = await PageService.getPageContent<CommitteeDetail>(`/investor/${committee}/${subCommittee}`)
    //     // console.log(response, "-------response");
    //     setSubCommitteeData(response)

    //     if (response.status == 400) {
    //         router.push(`/investor/${committee}`);
    //     }
    // }

    // useEffect(() => {
    //     getInvestorDetailData();
    // }, [])

    const breadcrumbData = [
        { label: "Home", href: "/" },
        { label: "Investor", href: `${WEB_BASE_URL}/investor` },
        { label: "Board Of Director", href: `${WEB_BASE_URL}/investor/board-of-directors` },
        { label: detailData?.data.name },
    ];

    return (
        <>
            {/* {notFound ? NotFound() : (
                <> */}
                    <CommitteBanner heading={detailData?.data.name} />
                    <AboutPagePagination items={detailData?.data.slug === "avanti-birla" ? [] : breadcrumbData} />
                    <BoardOfDetail informationDetail={detailData?.data} />
                {/* </>
            )} */}
            {/* <Link href="#" className="fixes-label">
                Reach us
            </Link> */}
        </>
    );
}

export default CommitteInvestorDetailScreen;