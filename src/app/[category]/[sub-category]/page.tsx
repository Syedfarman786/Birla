"use client";
import React, { useEffect, useState } from "react";
import AboutPagePagination from "../../../components/AboutComponent/AboutPagePagination";
import ProductListing from "../../../components/SubCategoryComponent/product-listing";
import AboutBanner from "../../../components/AboutComponent/AboutBanner";
import Link from "next/link";
import { SubCategoryResponse } from "@/services/types/subCategoryPageType";
import { PageService } from "@/services/api/endpoints/pageService";
import { useParams } from "next/navigation";
import "../../../components/SubCategoryComponent/style.css";

const SubCategory = () => {

    const params = useParams()
    const subCategory = params["sub-category"] as string;
    console.log(subCategory, "---------slug");

    const [subCategoryData, setSubCategoryData] = useState<SubCategoryResponse | null>(null);

    useEffect(() => {
        getSubCategoryData();
    }, [])

    const getSubCategoryData = async () => {
        const response = await PageService.getPageContent<SubCategoryResponse>(`/subcategory/${subCategory}`)
        console.log(response, "------------response");
        setSubCategoryData(response);
    }

    const breadcrumbData = [
        { label: "Home", href: "/" },
        { label: "Pipes & Fittings", href: "/category" },
        { label: "CPVC Pipes and Fittings", href: "" },
    ];

    const AboutBannerContent = {
        heading: "CPVC Pipes and Fittings",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum <br /> has been the industry's standard dummy text ever since the 1500s.",
        img: "/img/sub-category-banner.png"
    }


    return (
        <>
            <AboutBanner heading={subCategoryData?.data.title} description={subCategoryData?.data.shortDescription} desktopImg={subCategoryData?.data.thumbnailImage} />
            <AboutPagePagination items={breadcrumbData} />
            <ProductListing productData={subCategoryData?.data} />
            <Link href="#" className="fixes-label">
                Reach us
            </Link>
        </>
    );
}

export default SubCategory;