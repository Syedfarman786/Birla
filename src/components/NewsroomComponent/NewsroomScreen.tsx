"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import AboutBanner from "../../components/AboutComponent/AboutBanner";
import AboutPagePagination from "../../components/AboutComponent/AboutPagePagination";
import NewsroomTabSection from "../../components/NewsroomComponent/NewsroomTabSection";
import { NewroomCMS, NewsroomNews } from "@/services/types/newroomPageType";
import { PageService } from "@/services/api/endpoints/pageService";
import "../../components/NewsroomComponent/style.css";
import { usePageContent } from "@/utils/hooks/usePageContent";
import NotFound from "@/app/[...not-found]/page";

interface IPropsNewsroomData {
    newsroomData: NewroomCMS | null;
}

const NewsroomScreen = ({newsroomData} : IPropsNewsroomData) => {

    // const [newsroomCMSData, setNewsroomCMSData] = useState<NewroomCMS | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [newsroomNewsData, setNewsroomNewsData] = useState<NewsroomNews | null>(null);
    const [currentPage, setCurrentPage] = useState<number>(1);
    // const { data } = usePageContent("/newsroom");

    // useEffect(() => {
    //     getNewsroomCMSData();
    // }, [])

    // const getNewsroomCMSData = async () => {
    //     const response = await PageService.getPageContent<NewroomCMS>("/newsroom");
    //     // console.log(response, "------------response");
    //     setNewsroomCMSData(response);
    // }

    const getNewsroomNews = async (page: number, search: string = '') => {
        // console.log(page, "------------page")
        const response = await PageService.getPageContent<NewsroomNews>(`newsroom/news?page=${page}&search=${encodeURIComponent(search)}`);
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

    const handleSearch = () => {
        setCurrentPage(1); // reset to page 1
        getNewsroomNews(1, searchQuery);
    };

    const breadcrumbData = [
        { label: "Home", href: "/" },
        { label: newsroomData?.data.title }
    ];

    useEffect(() => {
        getNewsroomNews(currentPage);
    }, [currentPage])

    return (
        <>
            {/* {notFound ? NotFound() : (
                <> */}
                    <AboutBanner heading={newsroomData?.data.title} description={newsroomData?.data.description} desktopImg={newsroomData?.data.desktopBannerImage} mobileImg={newsroomData?.data.mobileBannerImage} status={newsroomData?.data.status} />
                    <AboutPagePagination items={breadcrumbData} />
                    {/* <Link href="/contact-us" className="fixes-label">
                Reach Us
            </Link> */}
                    <NewsroomTabSection newsroomNewsData={newsroomNewsData} currentPage={currentPage} handlePrevious={handlePrevious} handleNext={handleNext} handlePageChange={handlePageChange} setSearchQuery={setSearchQuery} handleSearch={handleSearch} />

                    {newsroomData?.data.status === 1 && (
                        <section className="lg:mb-20 xs:mb-10 container_ NewsroomTabSecSocialSec">
                            <div className="lg:mb-0 mb-10">
                                <h3 className="text-center xs:text-[20px]">{newsroomData.data.heading}</h3>
                                <div className="flex items-center justify-center mt-10 gap-20">
                                    <p className="text-lg font-[--Avenir-Regular]"><img src="img/message-image.png" alt="" />{newsroomData.data.email}</p>
                                    <p><img src="img/phone-image.png" alt="" />{newsroomData.data.phoneNumber}</p>
                                </div>
                            </div>
                        </section>
                    )}
                {/* </>
            )} */}
        </>
    )
}

export default NewsroomScreen;