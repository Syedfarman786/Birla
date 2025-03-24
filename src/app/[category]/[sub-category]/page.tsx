"use client";
import React, { useEffect, useState } from "react";
import AboutPagePagination from "../../../components/AboutComponent/AboutPagePagination";
import ProductListing from "../../../components/SubCategoryComponent/product-listing";
import AboutBanner from "../../../components/AboutComponent/AboutBanner";
import Link from "next/link";
import { SubCategoryResponse } from "@/services/types/subCategoryPageType";
import { PageService } from "@/services/api/endpoints/pageService";
import { useParams, useRouter } from "next/navigation";
import "../../../components/SubCategoryComponent/style.css";
import NotFound from "@/app/[...not-found]/page";

const SubCategory = () => {

  const params = useParams()
  const router = useRouter()
  const subCategory = params["sub-category"] as string;
  // console.log(subCategory, "---------slug");
  const WEB_BASE_URL = process.env.NEXT_PUBLIC_WEB_BASE_URL;

  if (subCategory === "not-found") {
    NotFound();
  }

  const [subCategoryData, setSubCategoryData] = useState<SubCategoryResponse | null>(null);

  useEffect(() => {
    getSubCategoryData();
  }, [])

  const getSubCategoryData = async () => {
    try{

      const response = await PageService.getPageContent<SubCategoryResponse>(`/subcategory/${subCategory}`)
      // console.log(response, "------------response");
      if(!response){
        router.push("/not-found")
      }
      setSubCategoryData(response);
    }catch (error){
      console.log("Error : ", error);
      router.push("/not-found")
    }
  }

  const breadcrumbData = [
    { label: "Home", href: "/" },
    { label: subCategoryData?.data.categoryTitle, href: `${WEB_BASE_URL}/${params.category}` },
    { label: subCategoryData?.data.title },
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
      {/* <Link href="#" className="fixes-label">
        Reach us
      </Link> */}
    </>
  );
}

export default SubCategory;