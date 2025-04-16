"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { PageService } from "@/services/api/endpoints/pageService";
import AboutBanner from "@/components/AboutComponent/AboutBanner";
import AboutPagePagination from "@/components/AboutComponent/AboutPagePagination";
import NewsroomDetail from "@/components/NewsroomDetailComponent/NewsroomDetail";
import { NewsroomDetailNews } from "@/services/types/newsroomDetailData";
import { usePageContent } from "@/utils/hooks/usePageContent";

const NewsroomDetailPage = () => {
    const params = useParams();
    const router = useRouter();
    const newsroomDetail = params?.newsroomDetail as string;
    // console.log(newsroomDetail, "--------params")

    const { data } = usePageContent(`/newsroom/news/${newsroomDetail}`);
    // const [newsroomDetailData, setNewsroomDetailData] = useState<NewsroomDetailNews | null>(null)

    // const getNewsroomDetailData = async () => {
    //     try {

    //         const response = await PageService.getPageContent<NewsroomDetailNews>(`/newsroom/news/${newsroomDetail}`)
    //         // console.log(response, "-------response");
    //         setNewsroomDetailData(response)

    //         if (response.status == 400) {
    //             router.push(`/newsroom`);
    //         }

    //     } catch (error) {
    //         console.log("Error :", error);
    //         router.push("/newsroom");
    //     }
    // }

    // useEffect(() => {
    //     getNewsroomDetailData();
    // }, [])

    // const breadcrumbData = [
    //     { label: "Home", href: "/" },
    //     { label: "Investor", href: `${WEB_BASE_URL}/investor` },
    //     { label: "Committee Compositions", href: `${WEB_BASE_URL}/investor/${subCommitteeData?.template}` },
    //     { label: subCommitteeData?.data.name },
    // ];

    return (
        <>
            <AboutBanner heading={data?.data.title} description={data?.data.shortDescription} status={data?.status} mobileImg={data?.data.thumbnail} desktopImg={data?.data.bannerImage} />
            {/* <AboutPagePagination items={breadcrumbData} /> */}
            <NewsroomDetail newsroomDescription={data?.data} />
            {/* <Link href="#" className="fixes-label">
                Reach us
            </Link> */}
        </>
    );
}

export default NewsroomDetailPage;