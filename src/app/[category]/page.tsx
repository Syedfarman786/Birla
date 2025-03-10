"use client";
import React, { useEffect, useState } from "react";
import "../globals.css";
import Link from "next/link";
import AboutPagePagination from "../../components/AboutComponent/AboutPagePagination";
import CharminarSliderSec from "../../components/CategoryComponent/CharminarSliderSec";
import CharminarPromiseSec from "../../components/CategoryComponent/CharminarPromiseSec";
import CharminarAdvantageSec from "../../components/CategoryComponent/CharminarAdvatangeSec";
import HomeCustomerSection from "../../components/HomeComponents/HomeCustomerSection";
import KeyClientsec from "../../components/CategoryComponent/KeyClientSec";
import CharminarLatest from "../../components/CategoryComponent/CharminarLatest";
import SubCategoryList from "../../components/CategoryComponent/subCategoryList";
import { PageService } from "@/services/api/endpoints/pageService";
import { CategoryData, Projects } from "@/services/types/categoryPageType";
import { notFound, useParams, useRouter } from 'next/navigation';
import AboutBanner from "../../components/AboutComponent/AboutBanner";
import "../../components/CategoryComponent/style.css";
import NotFound from "../[...not-found]/page";
import Awards from "@/components/HomeComponents/HomeProjectSec";
// import "../../components/HomeComponents/style.css";

const solutionPage = () => {

  const params = useParams()
  const router = useRouter();
  const category = params?.category as string;
  // console.log(category, "---------slug");
  // console.log("good the console runs")

  const [categoryData, setCategoryData] = useState<CategoryData | null>(null);

  if (category === "not-found") {
    NotFound();
  }

  
  const getCategoryData = async () => {
    try {
      const response = await PageService.getPageContent<CategoryData>(`category/${category}`);
      if (!response) {
        router.push("/not-found"); // Use Next.js's notFound instead of router.push
      }
      console.log(response, "--------response");
      setCategoryData(response)
    }catch (error){
      console.log("Error : ", error);
      router.push("/not-found");
    }
  }
  
  useEffect(() => {
    getCategoryData();
  }, [category])

  const [isSubCategory, setIsSubCategory] = useState(true);

  const breadcrumbData = [
    { label: "Home" },
    { label: categoryData?.data.title, href: "/category" }
  ];
  const [customerSectionContent, setCustomerSectionContent] = useState({
    MainHeading: "Testimonials",
  });

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setCustomerSectionContent({ MainHeading: " WHAT OUR CUSTOMERS SAY" });
      } else {
        setCustomerSectionContent({ MainHeading: "Testimonials" });
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <AboutBanner heading={categoryData?.data.title} description={categoryData?.data.shortDescription} desktopImg={categoryData?.data.bannerImage} mobileImg={categoryData?.data.thumbnail} status={categoryData?.status} />
      <AboutPagePagination items={breadcrumbData} />
      {categoryData?.data.subcategories && categoryData?.data.subcategories.length > 0 ? (
        <CharminarSliderSec charminarData={categoryData?.data} />
      ) : (
        <SubCategoryList productsData={categoryData?.data} />
      )}
      <CharminarPromiseSec promiseData={categoryData?.data.promise} />
      <CharminarAdvantageSec advantageData={categoryData?.data.advantage} />
      <Awards homeProjectData={categoryData?.data.projects.projects} homeProjectDataStatus={categoryData?.data.projects.status} />
      <HomeCustomerSection testimonialData={categoryData?.data.testimonials} testimonialDataStatus={categoryData?.data.testimonials.status.toString()} />
      <KeyClientsec clientData={categoryData?.data.clients} />
      {/* <Link href="/contact-us" className="fixes-label">
        Reach us
      </Link> */}
    </>
  );
};

export default solutionPage;


// import { notFound } from 'next/navigation';
// import { PageService } from '@/services/api/endpoints/pageService';
// import { CategoryData } from '@/services/types/categoryPageType';
// import CategoryPage from '../../components/CategoryComponent/CategoryPage';

// interface CategoryProps {
//   params?: { category?: string };  // Make params optional to handle edge cases
// }

// const Category = async ({ params }: CategoryProps) => {
//   if (!params?.category) {
//     console.error("Category param is missing"); 
//     notFound(); // Handle case where category param is undefined
//   }

//   console.log("Params:", params.category);

//   try {
//     // Fetch data using the category from params
//     const response = await PageService.getPageContent<CategoryData>(`category/${params.category}`);

//     // If the response is invalid, trigger the 404 page
//     if (!response) {
//       notFound();
//     }

//     // Pass the data to the Client Component
//     return <CategoryPage categoryData={response} />;
//   } catch (error) {
//     console.error("Error fetching category data:", error);
//     notFound(); // Trigger 404 if there's an error
//   }
// };

// export default Category;