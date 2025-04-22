"use client";
import { BlogDetailResponse } from "@/services/types/blogDetailPageType";
import AboutBanner from "../AboutComponent/AboutBanner";
import AboutPagePagination from "../AboutComponent/AboutPagePagination";
import BlogDetail from "./BlogDetail";
import BlogAlsoLike from "./BlogAlsoLike";
import "./style.css";

interface IPropsBlogDetailData {
    blogDetailData: BlogDetailResponse | null;
}


const BlogDetailScreen = ({ blogDetailData }: IPropsBlogDetailData) => {

    const WEB_BASE_URL = process.env.NEXT_PUBLIC_WEB_BASE_URL;

    const breadcrumbData = [
        { label: "Home", href: "/" },
        { label: "Blog", href: `${WEB_BASE_URL}/blog` },
        { label: blogDetailData?.data.blog.title }
    ];

    return (
        <>
            <AboutBanner heading={blogDetailData?.data.blog.title} description={blogDetailData?.data.blog.shortDescription} desktopImg={blogDetailData?.data.blog.thumbnail} mobileImg={blogDetailData?.data.blog.thumbnail} status={blogDetailData?.status} />
            <AboutPagePagination items={breadcrumbData} />
            <BlogDetail blogDetail={blogDetailData?.data} />
            <BlogAlsoLike blogAlsoLike={blogDetailData?.data.relatedBlogs} />
        </>
    )
}

export default BlogDetailScreen;