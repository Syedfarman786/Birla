"use client";
import HomeBanner from "../HomeComponents/HomeBanner";
import AboutBanner from "./AboutBanner";
import AboutPagePagination from "./AboutPagePagination";
import CompanyProfile from "./CompanyProfile";
import AboutWhoWeAreSec from "../../components/AboutComponent/AboutWhoWeAreSec";
import AboutOurPurposeSec from "../../components/AboutComponent/AboutOurPurposeSec";
import { AboutPageData } from "@/services/types/aboutPageTypes";
import "./style.css";

interface IPropsAboutData {
  aboutData : AboutPageData | null;
}

const AboutUsScreen = ({aboutData} : IPropsAboutData) => {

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
        </>
  );
};

export default AboutUsScreen;