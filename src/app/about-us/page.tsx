// "use client";
import React, { useEffect, useState } from "react";
import AboutBanner from "../../components/AboutComponent/AboutBanner";
import AboutPagePagination from "../../components/AboutComponent/AboutPagePagination";
import CompanyProfile from "../../components/AboutComponent/CompanyProfile";
import AboutWhoWeAreSec from "../../components/AboutComponent/AboutWhoWeAreSec";
import AboutOurPurposeSec from "../../components/AboutComponent/AboutOurPurposeSec";
import { PageService } from "@/services/api/endpoints/pageService";
import { AboutPageData } from "@/services/types/aboutPageTypes";
import "../../components/AboutComponent/style.css";
import HomeBanner from "@/components/HomeComponents/HomeBanner";
import AboutUsScreen from "@/components/AboutComponent/AboutScreen";
import NotFound from "../[...not-found]/page";

export async function generateMetadata() {
  try {
    const homePageData = await PageService.getPageContent<AboutPageData>("about-us");
    const canonicalUrl = `https://birlanu.com/about-us`;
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

export default async function AboutUsPage() {

  try {
    const response = await PageService.getPageContent<AboutPageData>("about-us");

    // console.log(response, "--------response");

    if (!response) {
      return NotFound();
    }

    //return <SolutionScreen data={response.data} />;
    return <AboutUsScreen aboutData={response} />
  } catch (error) {
    console.error("Category fetch error:", error);
    return NotFound();
  }
}

// const AboutUsPage = () => {

//   const [aboutData, setAboutData] = useState<AboutPageData | null>(null);

//   const getAboutData = async () => {
//     try {
//       const data = await PageService.getPageContent<AboutPageData>("about-us");
//       // console.log(data ,"-----------data");
//       setAboutData(data);
//     } catch (error) {
//       console.log("Error :", error);
//     }
//   }

//   useEffect(() => {
//     getAboutData();
//   }, [])

//   const breadcrumbData = [
//     { label: "Home", href: "/" },
//     { label: aboutData?.banner.title }
//   ];

//   return (
//     <>
//       {aboutData?.banners && aboutData?.banners.length > 0 ? (
//         <HomeBanner homeBannerData={aboutData.banners} type={"About"} />
//       ) : (
//         <AboutBanner heading={aboutData?.banner.title} description={aboutData?.banner.description} desktopImg={aboutData?.banner.desktopBannerImage} mobileImg={aboutData?.banner.mobileBannerImage} status={aboutData?.banner.status} />
//       )}
//       <AboutPagePagination items={breadcrumbData} />
//       <AboutWhoWeAreSec aboutWhoWeAreData={aboutData?.whoWeAre} />
//       <CompanyProfile aboutCompanyProfileData={aboutData?.companyProfile} />
//       <AboutOurPurposeSec aboutPurposeSec={aboutData?.value} />
//       {/* <HomeTestimonialSec /> */}
//       {/* <Link href="#" className="fixes-label">
//         Reach us
//       </Link> */}
//     </>
//   );
// };

// export default AboutUsPage;
