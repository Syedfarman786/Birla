"use client";
import React, { useEffect, useState } from "react";
import HomeBanner from "../components/HomeComponents/HomeBanner";
import HomeOurSolution from "../components/HomeComponents/HomeOurSolution";
import InfoGrid from "../components/HomeComponents/InfoGrid";
import HomeMakeSec from "../components/HomeComponents/HomeMakeSec";
import HomeProjectSec from "../components/HomeComponents/HomeProjectSec";
import HomeBuilding from "../components/HomeComponents/HomeBuilding";
import HomeNewsRoom from "../components/HomeComponents/HomeNewsRoom";
import Link from "next/link";
import "../components/HomeComponents/style.css";
import { HomePageData } from "@/services/types/homePageTypes";
import { PageService } from "@/services/api/endpoints/pageService";
import PopUp from "@/components/HomeComponents/PopUp";
import AlertPopUp from "@/components/HomeComponents/AlertPopUp";
// import AlertPopUp from "@/components/HomeComponents/AlertPopUp";

const HomePage = () => {

  const [homePageData, setHomePageData] = useState<HomePageData | null>(null);

  
  const homeData = async () => {
    try {
      const responseData = await PageService.getPageContent<HomePageData>("/home");
      // console.log(responseData, "---------responseData");
      setHomePageData(responseData);
    } catch (error) {
      console.log("Error fetching page data:", error);
    }
  }
  
  useEffect(() => {
    homeData();
  }, [])

  return (
    <>
      <HomeBanner homeBannerData={homePageData?.banner} />
      <InfoGrid homeInfoGrid={homePageData?.features} />
      <HomeOurSolution homeProductsData={homePageData?.products} />
      <HomeMakeSec homeMakeData={homePageData?.about} />
      <HomeProjectSec homeProjectData={homePageData?.projects} />
      <HomeBuilding homeBuildingData={homePageData?.csr} />
      <HomeNewsRoom homeNewsroomData={homePageData?.newsroom} />
      {/* <AlertPopUp /> */}
      {/* <PopUp /> */}
      {/* <Link href="/contact-us" className="fixes-label">
        Reach us
      </Link> */}
    </>
  );
};

export default HomePage;
