"use client"
import Link from "next/link";
import AboutBanner from "../../components/AboutComponent/AboutBanner";
import AboutPagePagination from "../../components/AboutComponent/AboutPagePagination";
import BlogCard from "../../components/BlogComponent/BlogCard";
import BlogVideo from "../../components/BlogComponent/BlogVideo";
import { useEffect, useState } from "react";
import { BlogPageData } from "@/services/types/blogPageTypes";
import { PageService } from "@/services/api/endpoints/pageService";
import "../../components/BlogComponent/style.css";

const BlogPage = () => {

    const [blogData, setBlogData] = useState<BlogPageData | null>(null);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [lastPage, setLastPage] = useState<number>(1);

    useEffect(() => {
        if (currentPage === 1) {
            setBlogData(null);
        }
        getBlogPageData(currentPage);
    }, [currentPage])

    const getBlogPageData = async (page: number) => {
        const data = await PageService.getPageContent<BlogPageData>(`/blog?page=${page}`);
        console.log(data, "-------------data");
        if (data?.data?.length) {
            console.log("good");
            setBlogData((prevData) => ({
                ...prevData,
                cms : data.cms,
                data: prevData && page !== 1 ? [...prevData.data, ...data.data] : data.data,
                pagination: data.pagination,
                status: data.status,
                message: data.message
            }));
            setLastPage(data?.pagination.lastPage);
        }
    }

    const loadMoreData = () => {
        if (currentPage < lastPage) {
            const nextPage = currentPage + 1;
            setCurrentPage(nextPage);
        }
    }

    const breadcrumbData = [
        { label: "Home" },
        { label: blogData?.cms.title, href: "/" }
    ];

    return (
        <>
            <AboutBanner heading={blogData?.cms.title} description={blogData?.cms.description} desktopImg={blogData?.cms.desktopBannerImage} mobileImg={blogData?.cms.mobileBannerImage} status={blogData?.status} />
            <AboutPagePagination items={breadcrumbData} />
            {/* <Link href="#" className="fixes-label">
                Reach Us
            </Link> */}
            <BlogCard blogCardData={blogData?.data} />
            {currentPage < lastPage && (
                <section className="flex justify-center ">
                    <button className="border-t-[2px] border-b-[2px] border-[var(--red-color)] px-20 py-3 self-center flex" onClick={loadMoreData}><p>Load More</p></button>
                </section>
            )}
            {/* <BlogVideo blogVideoData={blogData?.cms.commitment} /> */}
            <Link href="#" className="fixes-label">
                Reach us
            </Link>
        </>
    )
}

export default BlogPage;