"use client"
import AboutPagePagination from "../../components/AboutComponent/AboutPagePagination";
import { useEffect, useState } from "react";
import { BlogPageData } from "@/services/types/blogPageTypes";
import { PageService } from "@/services/api/endpoints/pageService";
import BlogCard from "./BlogCard";
import AboutBanner from "../AboutComponent/AboutBanner";
import { useRouter } from "next/navigation";
import "./style.css";

const BlogScreen = () => {

    const router = useRouter();
    const [blogData, setBlogData] = useState<BlogPageData | null>(null);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [lastPage, setLastPage] = useState<number>(1);

    const getBlogPageData = async (page: number) => {
        try {
            const data = await PageService.getPageContent<BlogPageData>(`/blog?page=${page}`);

            if (data.status === 400 || data.status === 404) {
                return router.push("/not-found");
            }
            if (data?.data?.length) {
                setBlogData((prevData) => ({
                    ...prevData,
                    cms: data.cms,
                    data: prevData && page !== 1 ? [...prevData.data, ...data.data] : data.data,
                    pagination: data.pagination,
                    status: data.status,
                    message: data.message
                }));
                setLastPage(data?.pagination.lastPage);
            }
        } catch (error) {
            console.log("Error : ", error)
            return router.push("/not-found");
        }
    }

    const loadMoreData = () => {
        if (currentPage < lastPage) {
            const nextPage = currentPage + 1;
            setCurrentPage(nextPage);
        }
    }

    const breadcrumbData = [
        { label: "Home", href: "/" },
        { label: blogData?.cms.title }
    ];

    useEffect(() => {
        if (currentPage === 1) {
            setBlogData(null);
        }
        getBlogPageData(currentPage);
    }, [currentPage])

    return (
        <>
            <AboutBanner heading={blogData?.cms.title} description={blogData?.cms.description} desktopImg={blogData?.cms.desktopBannerImage} mobileImg={blogData?.cms.mobileBannerImage} status={blogData?.status} />
            <AboutPagePagination items={breadcrumbData} />
            <BlogCard blogCardData={blogData?.data} />
            {currentPage < lastPage && (
                <section className="flex justify-center ">
                    <button className="border-t-[2px] border-b-[2px] border-[var(--red-color)] px-20 py-3 self-center flex" onClick={loadMoreData}><p>Load More</p></button>
                </section>
            )}
        </>
    )
}

export default BlogScreen;