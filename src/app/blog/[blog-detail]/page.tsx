"use client";
import Link from "next/link";
import AboutBanner from "../../../components/AboutComponent/AboutBanner"
import AboutPagePagination from "../../../components/AboutComponent/AboutPagePagination";
import BlogDetail from "../../../components/BlogDetailComponet/BlogDetail";
import BlogAlsoLike from "../../../components/BlogDetailComponet/BlogAlsoLike";
import { useEffect, useState } from "react";
import { BlogDetailResponse } from "@/services/types/blogDetailPageType";
import { PageService } from "@/services/api/endpoints/pageService";
import { useParams } from "next/navigation";
import "../../../components/BlogDetailComponet/style.css";

const BlogDetailsPage = () => {

    const params = useParams()
    const blogDetailSlug = params["blog-detail"] as string;
    console.log(params, "---------blogslug");

    const [blogDetailData, setBlogDetailData] = useState<BlogDetailResponse | null>(null);

    useEffect(() => {
        getBlogDetailData();
    }, [])

    const getBlogDetailData = async () => {
        const response = await PageService.getPageContent<BlogDetailResponse>(`/blog/${blogDetailSlug}`);
        console.log(response, "----------response   ")
        setBlogDetailData(response);
    }

    const breadcrumbData = [
        { label: "Home"},
        { label: "Blog"},
        { label: blogDetailData?.data.blog.title, href: "/"  }
    ];

    return (
        <>
            <AboutBanner heading={blogDetailData?.data.blog.title} description={blogDetailData?.data.blog.shortDescription} desktopImg={blogDetailData?.data.blog.thumbnail} mobileImg={blogDetailData?.data.blog.thumbnail} status={blogDetailData?.status} />
            <AboutPagePagination items={breadcrumbData} />
            {/* <Link href="#" className="fixes-label">
                Reach Us
            </Link> */}
            <BlogDetail blogDetail={blogDetailData?.data} />
            <BlogAlsoLike blogAlsoLike={blogDetailData?.data.relatedBlogs} />
            <Link href="#" className="fixes-label">
                Reach us
            </Link>
        </>
    )
}

export default BlogDetailsPage;