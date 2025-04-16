"use client"
import Link from "next/link";
import AboutPagePagination from "../../components/AboutComponent/AboutPagePagination";
import { useEffect, useState } from "react";
import { BlogPageData } from "@/services/types/blogPageTypes";
import { PageService } from "@/services/api/endpoints/pageService";
import BlogCard from "./BlogCard";
import AboutBanner from "../AboutComponent/AboutBanner";
import NotFound from "@/app/[...not-found]/page";
import { useRouter } from "next/navigation";

const BlogScreen = () => {

    const router = useRouter();
    const [blogData, setBlogData] = useState<BlogPageData | null>(null);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [lastPage, setLastPage] = useState<number>(1);
    const [notFound, setNotFound] = useState(false);

    useEffect(() => {
        if (currentPage === 1) {
            setBlogData(null);
        }
        getBlogPageData(currentPage);
    }, [currentPage])

    const getBlogPageData = async (page: number) => {
        try {
            const data = await PageService.getPageContent<BlogPageData>(`/blog?page=${page}`);

            if (data.status === 400 || data.status === 404) {
                // setNotFound(true);
                return router.push("/not-found");
            }
            // console.log(data, "-------------data");
            if (data?.data?.length) {
                // console.log("good");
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
            // setNotFound(true);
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

    return (
        <>
            {/* {notFound ? NotFound : (
                <> */}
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
                {/* </>
            )} */}
            {/* <BlogVideo blogVideoData={blogData?.cms.commitment} /> */}
        </>
    )
}

export default BlogScreen;