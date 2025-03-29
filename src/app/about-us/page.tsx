"use client";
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

const AboutUsPage = () => {

  const [aboutData, setAboutData] = useState<AboutPageData | null>(null);

  const getAboutData = async () => {
    try {
      const data = await PageService.getPageContent<AboutPageData>("about-us");
      // console.log(data ,"-----------data");
      setAboutData(data);
    } catch (error) {
      console.log("Error :", error);
    }
  }

  useEffect(() => {
    getAboutData();
  }, [])

  const breadcrumbData = [
    { label: "Home", href: "/" },
    { label: aboutData?.banner.title }
  ];

  return (
    <>
      {aboutData?.banners && aboutData?.banners.length > 0 ? (
        <HomeBanner homeBannerData={aboutData.banners} type={"About"} />
      ) : (
        <AboutBanner heading={aboutData?.banner.title} description={aboutData?.banner.description} desktopImg={aboutData?.banner.desktopBannerImage} mobileImg={aboutData?.banner.mobileBannerImage} status={aboutData?.banner.status} />
      )}
      <AboutPagePagination items={breadcrumbData} />
      <AboutWhoWeAreSec aboutWhoWeAreData={aboutData?.whoWeAre} />
      <CompanyProfile aboutCompanyProfileData={aboutData?.companyProfile} />
      <AboutOurPurposeSec aboutPurposeSec={aboutData?.value} />
      {/* <HomeTestimonialSec /> */}
      {/* <Link href="#" className="fixes-label">
        Reach us
      </Link> */}
    </>
  );
};

export default AboutUsPage;
