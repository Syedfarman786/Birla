"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import AboutBanner from "../../components/AboutComponent/AboutBanner";
import AboutPagePagination from "../../components/AboutComponent/AboutPagePagination";
import NewsroomTabSection from "../../components/NewsroomComponent/NewsroomTabSection";
import { NewroomCMS, NewsroomNews } from "@/services/types/newroomPageType";
import { PageService } from "@/services/api/endpoints/pageService";
import "../../components/NewsroomComponent/style.css";

const NewsroomScreen = () => {

    const [newsroomCMSData, setNewsroomCMSData] = useState<NewroomCMS | null>(null);
    const [newsroomNewsData, setNewsroomNewsData] = useState<NewsroomNews | null>(null);
    const [currentPage, setCurrentPage] = useState<number>(1);

    useEffect(() => {
        getNewsroomCMSData();
    }, [])

    useEffect(() => {
        getNewsroomNews(currentPage);
    }, [currentPage])

    const getNewsroomCMSData = async () => {
        const response = await PageService.getPageContent<NewroomCMS>("/newsroom");
        // console.log(response, "------------response");
        setNewsroomCMSData(response);
    }

    const getNewsroomNews = async (page: number) => {
        // console.log(page, "------------page")
        const response = await PageService.getPageContent<NewsroomNews>(`newsroom/news?page=${page}`);
        // console.log(response, "--------getNewsroomNews");
        setNewsroomNewsData(response)
    }

    const handlePrevious = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
            console.log("trigerred from previouse...")
        };
    };

    const handleNext = () => {
        if (currentPage < (newsroomNewsData?.pagination.lastPage || 1)) {
            setCurrentPage(currentPage + 1);
            console.log("trigerred from next...")
        }
    };

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        console.log("trigerred from page change...")
    };

    const breadcrumbData = [
        { label: "Home", href: "/"},
        { label: newsroomCMSData?.data.title }
    ];

    return (
        <>
            <AboutBanner heading={newsroomCMSData?.data.title} description={newsroomCMSData?.data.description} desktopImg={newsroomCMSData?.data.desktopBannerImage} mobileImg={newsroomCMSData?.data.mobileBannerImage} status={newsroomCMSData?.data.status} />
            <AboutPagePagination items={breadcrumbData} />
            {/* <Link href="/contact-us" className="fixes-label">
                Reach Us
            </Link> */}
            <NewsroomTabSection newsroomNewsData={newsroomNewsData} currentPage={currentPage} handlePrevious={handlePrevious} handleNext={handleNext} handlePageChange={handlePageChange} />

            {newsroomCMSData?.data.status === 1 && (
                <section className="lg:mb-20 xs:mb-10 container_ NewsroomTabSecSocialSec">
                    <div className="lg:mb-0 mb-10">
                        <h3 className="text-center xs:text-[20px]">{newsroomCMSData.data.heading}</h3>
                        <div className="flex items-center justify-center mt-10 gap-20">
                            <p className="text-lg font-[--Avenir-Regular]"><img src="img/message-image.png" alt="" />{newsroomCMSData.data.email}</p>
                            <p><img src="img/phone-image.png" alt="" />{newsroomCMSData.data.phoneNumber}</p>
                        </div>
                    </div>
                </section>
            )}
        </>
    )
}

export default NewsroomScreen;