"use client";
import React, { useEffect, useState } from "react";
import AboutPagePagination from "@/components/AboutComponent/AboutPagePagination";
import ProductListing from "@/components/SubCategoryComponent/product-listing";
import ProductCard from "@/components/ProductComponent/ProductCard";
import AboutBanner from "@/components/AboutComponent/AboutBanner";

import Link from "next/link";
import { SubCategoryResponse } from "@/services/types/subCategoryPageType";
import { PageService } from "@/services/api/endpoints/pageService";
import { useParams, useRouter } from "next/navigation";
import "../../../../components/SubCategoryComponent/style.css";

import NotFound from "@/app/[...not-found]/page";
import { usePageContent } from "@/utils/hooks/usePageContent";

const ChildCategory = () => {
  const params = useParams();
  const router = useRouter();
  const category = params["category"] as string;
  const subCategory = params["sub-category"] as string;
  const childCategory = params["child-category"] as string;

  // console.log(subCategory, "---------slug");
  const WEB_BASE_URL = process.env.NEXT_PUBLIC_WEB_BASE_URL;

  if (childCategory === "not-found") {
    NotFound();
  }

  const { data } = usePageContent(`/childcategory/${childCategory}`);

  // const [subCategoryData, setSubCategoryData] = useState<SubCategoryResponse | null>(null);

  // useEffect(() => {
  //   getSubCategoryData();
  // }, [])

  // const getSubCategoryData = async () => {
  //   try{

  //     const response = await PageService.getPageContent<SubCategoryResponse>(`/subcategory/${subCategory}`)
  //     // console.log(response, "------------response");
  //     if(!response){
  //       router.push("/not-found")
  //     }
  //     setSubCategoryData(response);
  //   }catch (error){
  //     console.log("Error : ", error);
  //     router.push("/not-found")
  //   }
  // }

  console.log(data, "final data");

  const breadcrumbData = [
    { label: "Home", href: "/" },
    {
      label: data?.data.categoryTitle,
      href: `${WEB_BASE_URL}/${params.category}`,
    },
    {
      label: data?.data.subcategoryTitle,
      href: `${WEB_BASE_URL}/${category}/${subCategory}`,
    },
    { label: data?.data.title },
  ];

  const AboutBannerContent = {
    heading: "CPVC Pipes and Fittings",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum <br /> has been the industry's standard dummy text ever since the 1500s.",
    img: "/img/sub-category-banner.png",
  };

  //   console.log(data?.data?.productAndCategory, "productAndCategory");

  return (
    <>
      {/* {notFound ? NotFound : (
        <> */}
      <AboutBanner
        heading={data?.data.title}
        description={data?.data.shortDescription}
        desktopImg={data?.data.bannerImage}
        mobileImg={data?.data.thumbnail}
        status={data?.status}
      />
      <AboutPagePagination items={breadcrumbData} />

      {data?.data?.description && (
        <div className="charminar-slider-sec-main">
          <div className="container_">
            <p
              className="pagination-content text-center"
              dangerouslySetInnerHTML={{
                __html: data?.data?.description || "",
              }}
            ></p>
          </div>
        </div>
      )}

      {/* <ProductListing productData={data?.data} /> */}
      <ProductCard
        backTitle={data?.data.subcategoryTitle}
        backLink={`${category}/${subCategory}`}
        isParent={false}
        productData={data?.data}
      />
      {/* <Link href="#" className="fixes-label">
        Reach us
        </Link> */}
      {/* </>
      )} */}
    </>
  );
};

export default ChildCategory;
