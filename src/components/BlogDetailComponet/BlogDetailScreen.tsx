"use client";
import { useEffect, useState } from "react";
import { BlogDetailResponse } from "@/services/types/blogDetailPageType";
import { PageService } from "@/services/api/endpoints/pageService";
import { useParams } from "next/navigation";
import AboutBanner from "../AboutComponent/AboutBanner";
import AboutPagePagination from "../AboutComponent/AboutPagePagination";
import BlogDetail from "./BlogDetail";
import BlogAlsoLike from "./BlogAlsoLike";
import { usePageContent } from "@/utils/hooks/usePageContent";
import NotFound from "@/app/[...not-found]/page";

interface IPropsBlogDetailData {
    blogDetailData: BlogDetailResponse | null;
}


const BlogDetailScreen = ({blogDetailData} : IPropsBlogDetailData) => {

    const params = useParams()
    const blogDetailSlug = params["blog-detail"] as string;
    // console.log(params, "---------blogslug");
    const WEB_BASE_URL = process.env.NEXT_PUBLIC_WEB_BASE_URL;

    // const { data } = usePageContent(`/blog/${blogDetailSlug}`);

    // const [blogDetailData, setBlogDetailData] = useState<BlogDetailResponse | null>(null);

    // useEffect(() => {
    //     getBlogDetailData();
    // }, [])

    // const getBlogDetailData = async () => {
    //     const response = await PageService.getPageContent<BlogDetailResponse>(`/blog/${blogDetailSlug}`);
    //     // console.log(response, "----------response")
    //     setBlogDetailData(response);
    // }

    const breadcrumbData = [
        { label: "Home", href: "/" },
        { label: "Blog", href: `${WEB_BASE_URL}/blog` },
        { label: blogDetailData?.data.blog.title }
    ];

    return (
        <>
            {/* {notFound ? NotFound : (
                <> */}
                    <AboutBanner heading={blogDetailData?.data.blog.title} description={blogDetailData?.data.blog.shortDescription} desktopImg={blogDetailData?.data.blog.thumbnail} mobileImg={blogDetailData?.data.blog.thumbnail} status={blogDetailData?.status} />
                    <AboutPagePagination items={breadcrumbData} />
                    {/* <Link href="#" className="fixes-label">
                Reach Us
                </Link> */}
                    <BlogDetail blogDetail={blogDetailData?.data} />
                    <BlogAlsoLike blogAlsoLike={blogDetailData?.data.relatedBlogs} />
                {/* </>
            )} */}
        </>
    )
}

export default BlogDetailScreen;