"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { PageService } from "@/services/api/endpoints/pageService";
import { CommitteeDetail } from "@/services/types/committeeDetailPageType";
import AboutBanner from "@/components/AboutComponent/AboutBanner";
import AboutPagePagination from "@/components/AboutComponent/AboutPagePagination";
import NewsroomDetail from "@/components/NewsroomDetailComponent/NewsroomDetail";

const NewsroomDetailPage = () => {
    const params = useParams();
    const router = useRouter();
    const newsroomDetail = params?.newsroomDetail as string;
    console.log(newsroomDetail, "--------params")

    const [newsroomDetailData, setNewsroomDetailData] = useState<CommitteeDetail | null>(null)

    const getNewsroomDetailData = async () => {
        try {

            const response = await PageService.getPageContent<CommitteeDetail>(`/newsroom/${newsroomDetail}`)
            console.log(response, "-------response");
            setNewsroomDetailData(response)

            if (response.status == 400) {
                router.push(`/newsroom`);
            }

        } catch (error) {
            console.log("Error :", error);
            router.push("/newsroom");
        }
    }

    useEffect(() => {
        getNewsroomDetailData();
    }, [])

    // const breadcrumbData = [
    //     { label: "Home", href: "/" },
    //     { label: "Investor", href: `${WEB_BASE_URL}/investor` },
    //     { label: "Committee Compositions", href: `${WEB_BASE_URL}/investor/${subCommitteeData?.template}` },
    //     { label: subCommitteeData?.data.name },
    // ];

    return (
        <>
            <AboutBanner />
            {/* <AboutPagePagination items={breadcrumbData} /> */}
            <NewsroomDetail />
            {/* <Link href="#" className="fixes-label">
                Reach us
            </Link> */}
        </>
    );
}

export default NewsroomDetailPage;