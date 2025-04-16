"use client";
import HomeBanner from "../HomeComponents/HomeBanner";
import AboutBanner from "./AboutBanner";
import AboutPagePagination from "./AboutPagePagination";
import CompanyProfile from "./CompanyProfile";
import AboutWhoWeAreSec from "../../components/AboutComponent/AboutWhoWeAreSec";
import AboutOurPurposeSec from "../../components/AboutComponent/AboutOurPurposeSec";
import { useEffect, useState } from "react";
import { PageService } from "@/services/api/endpoints/pageService";
import { AboutPageData } from "@/services/types/aboutPageTypes";
import { usePageContent } from "@/utils/hooks/usePageContent";
import NotFound from "@/app/[...not-found]/page";

interface IPropsAboutData {
  aboutData : AboutPageData | null;
}

const AboutUsScreen = ({aboutData} : IPropsAboutData) => {

  // const { data } = usePageContent("about-us");
  // const [aboutData, setAboutData] = useState<AboutPageData | null>(null);

  // const getAboutData = async () => {
  //   try {
  //     const data = await PageService.getPageContent<AboutPageData>("about-us");
  //     // console.log(data ,"-----------data");
  //     setAboutData(data);
  //   } catch (error) {
  //     console.log("Error :", error);
  //   }
  // }

  // useEffect(() => {
  //   getAboutData();
  // }, [])

  const breadcrumbData = [
    { label: "Home", href: "/" },
    { label: aboutData?.banner.title }
  ];

  return (
    <>
      {/* {notFound ? NotFound : (
        <> */}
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
      // )}
      // {/* <HomeTestimonialSec /> */}
      // {/* <Link href="#" className="fixes-label">
      //     Reach us
      //   </Link> */}
    // </>
  );
};

export default AboutUsScreen;