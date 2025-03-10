"use client";
import React from "react";
import AboutPagePagination from "../../components/AboutComponent/AboutPagePagination";
import ProductDetailSlider from "../../components/ProductComponent/ProductDetailSlider";
import Features from "../../components/ProductComponent/Features";
import Benefits from "../../components/ProductComponent/Benefits";
import RelatedProductSec from "../../components/ProductComponent/RelatedProductSec";
import ProductDetailPageProfileSec from "../../components/ProductComponent/ProductDetailPageProfileSec";
import Link from "next/link";
import "../../components/ProductComponent/style.css";

const ProductPage = () => {

    const breadcrumbData = [
        { label: "Home" },
        { label: "Roofing Solutions" },
        { label: "Charminar Fibre Cement Sheets", href: "/roofing-solutions" }, // No link for the current page
    ];

    return (
        <>
            <AboutPagePagination items={breadcrumbData} />
            <ProductDetailSlider />
            <Features />
            <Benefits />
            <ProductDetailPageProfileSec />
            <RelatedProductSec />
            {/* <Link href="#" className="fixes-label">
                Reach us
            </Link> */}
        </>
    );
}

export default ProductPage;