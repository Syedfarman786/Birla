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
import { CategoryData } from "@/services/types/categoryPageType";
import { useParams } from 'next/navigation';
import AboutBanner from "../../components/AboutComponent/AboutBanner";
import "../../components/CategoryComponent/style.css";

const solutionPage = () => {

  const params = useParams()
  const category = params?.category as string;
  console.log(category, "---------slug");

  const [categoryData, setCategoryData] = useState<CategoryData | null>(null);

  useEffect(() => {
    getCategoryData();
  }, [])

  const getCategoryData = async () => {
    const response = await PageService.getPageContent<CategoryData>(`category/${category}`);
    console.log(response, "--------response");
    setCategoryData(response)
  }


  const [isSubCategory, setIsSubCategory] = useState(true);

  const breadcrumbData = [
    { label: "Home" },
    { label: "Pipes and Fittings", href: "/category" }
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
      <CharminarLatest projectData={categoryData?.data.projects} />
      <HomeCustomerSection testimonialData={categoryData?.data.testimonials} />
      <KeyClientsec clientData={categoryData?.data.clients} />
      <Link href="#" className="fixes-label">
        Reach out to us
      </Link>
    </>
  );
};

export default solutionPage;
