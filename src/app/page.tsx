// "use client";
import React, { useEffect, useState } from "react";
// import HomeBanner from "../components/HomeComponents/HomeBanner";
// import HomeOurSolution from "../components/HomeComponents/HomeOurSolution";
// import InfoGrid from "../components/HomeComponents/InfoGrid";
// import HomeMakeSec from "../components/HomeComponents/HomeMakeSec";
// import HomeProjectSec from "../components/HomeComponents/HomeProjectSec";
// import HomeBuilding from "../components/HomeComponents/HomeBuilding";
// import HomeNewsRoom from "../components/HomeComponents/HomeNewsRoom";
// import Link from "next/link";
import "../components/HomeComponents/style.css";
import { HomePageData } from "@/services/types/homePageTypes";
import { PageService } from "@/services/api/endpoints/pageService";
// import PopUp from "@/components/HomeComponents/PopUp";
// import AlertPopUp from "@/components/HomeComponents/AlertPopUp";
// import Head from "next/head";
// import { Metadata } from "next";
// import Meta from "@/components/HeaderFooter/Meta";
import HomeScreen from "@/components/HomeComponents/HomeScreen";
import NotFound from "./[...not-found]/page";
// import AlertPopUp from "@/components/HomeComponents/AlertPopUp";

// export const metadata: Metadata = {
//   title: 'Invoices | Acme Dashboard',
// }

export async function generateMetadata() {
  try {
    const homePageData = await PageService.getPageContent<HomePageData>("/home");
    const canonicalUrl = `https://birlanu.com/`;
    return {
      title: homePageData?.meta?.metaTitle || "BirlaNu",
      description: homePageData?.meta?.metaDescription || "Default description",
      // robots: homePageData?.meta?.metaRobots || "index, follow",
      openGraph: {
        title: homePageData?.meta?.ogTitle || homePageData?.meta?.metaTitle || "Default OG Title",
        description: homePageData?.meta?.ogDescription || homePageData?.meta?.metaDescription || "Default OG Description",
        url: homePageData?.meta?.ogUrl || "https://example.com",
        images: [{
          url: homePageData?.meta?.ogImage || "/default-og-image.jpg",
        }],
      },
      twitter: {
        title: homePageData?.meta?.twitterTitle || homePageData?.meta?.metaTitle || "Default Twitter Title",
        description: homePageData?.meta?.twitterDescription || homePageData?.meta?.metaDescription || "Default Twitter Description",
        images: homePageData?.meta?.twitterImage || "/default-twitter-image.jpg",
        card: homePageData?.meta?.twitterCard || "summary",
      },
      alternates: {
        canonical: canonicalUrl,
      },
      // ... other metadata fields
    };
  } catch (error) {
    return {
      title: "BirlaNu",
      description: "Default description",
    };
  }
}

export default async function HomePage() {

  try {
    const response = await PageService.getPageContent<HomePageData>("/home");

    // console.log(response, "--------response");

    if (!response) {
      return NotFound();
    }

    //return <SolutionScreen data={response.data} />;
    return <HomeScreen homeData={response} />
  } catch (error) {
    console.error("Category fetch error:", error);
    return NotFound();
  }
}

// const HomePage = () => {

//   const [homePageData, setHomePageData] = useState<HomePageData | null>(null);


//   const homeData = async () => {
//     try {
//       const responseData = await PageService.getPageContent<HomePageData>("/home");
//       // console.log(responseData, "---------responseData");
//       setHomePageData(responseData);
//     } catch (error) {
//       console.log("Error fetching page data:", error);
//     }
//   }

//   useEffect(() => {
//     homeData();
//   }, [])

//   const meta = homePageData?.meta;

//   return (
//     <>

//       <Meta meta={homePageData?.meta} />

//       <HomeBanner homeBannerData={homePageData?.banner} />
//       <InfoGrid homeInfoGrid={homePageData?.features} />
//       <HomeOurSolution homeProductsData={homePageData?.products} />
//       <HomeMakeSec homeMakeData={homePageData?.about} />
//       <HomeProjectSec homeProjectData={homePageData?.projects} />
//       <HomeBuilding homeBuildingData={homePageData?.csr} />
//       <HomeNewsRoom homeNewsroomData={homePageData?.newsroom} />
//       {/* <AlertPopUp /> */}
//       {/* <PopUp /> */}
//       {/* <Link href="/contact-us" className="fixes-label">
//         Reach us
//       </Link> */}
//     </>
//   );
// };

// export default HomePage;
