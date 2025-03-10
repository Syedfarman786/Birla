"use client";
import React, { useEffect, useState } from "react";
import CommitteBanner from "../../../../components/CommitteeCompositionComponent/CommitteBanner";
import AboutPagePagination from "../../../../components/AboutComponent/AboutPagePagination";
import BoardOfDetail from "../../../../components/CommitteeInvestorDetailComponent/BoardOfDetail";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { PageService } from "@/services/api/endpoints/pageService";
import { CommitteeDetail } from "@/services/types/committeeDetailPageType";
import "../../../../components/CommitteeInvestorDetailComponent/style.css";

const CommitteInvestorDetailPage = () => {
    const params = useParams();
    const router = useRouter();
    const subCommittee = params.committeInvestorDetail as string;
    const committee = params.slug as string;
    // console.log(params, "--------params")

    const [subCommitteeData, setSubCommitteeData] = useState<CommitteeDetail | null>(null)

    const getInvestorDetailData = async() => {
        const response = await PageService.getPageContent<CommitteeDetail>(`/investor/${committee}/${subCommittee}`)
        console.log(response, "-------response");
        setSubCommitteeData(response)

        if (response.status == 400) {
            router.push(`/investor/${committee}`);
        }
    }

    useEffect(() => {
        getInvestorDetailData();
    }, [])

    const breadcrumbData = [
        { label: "Home" },
        { label: "Investor" },
        { label: "Committee Compositions" },
        { label: subCommitteeData?.data.name, href: "/CK-Birla" },
    ];

    return (
        <>
            <CommitteBanner heading={subCommitteeData?.data.name} />
            <AboutPagePagination items={breadcrumbData} />
            <BoardOfDetail informationDetail={subCommitteeData?.data} />
            {/* <Link href="#" className="fixes-label">
                Reach us
            </Link> */}
        </>
    );
}

export default CommitteInvestorDetailPage;