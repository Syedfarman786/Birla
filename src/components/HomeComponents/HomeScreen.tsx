"use client";
import HomeBanner from "./HomeBanner";
import InfoGrid from "./InfoGrid";
import HomeOurSolution from "./HomeOurSolution";
import HomeBuilding from "./HomeBuilding";
import HomeNewsRoom from "./HomeNewsRoom";
import HomeMakeSec from "./HomeMakeSec";
import HomeProjectSec from "./HomeProjectSec";
import { HomePageData } from "@/services/types/homePageTypes";
import "./style.css";
import ImageDisclaimer from "./DisclaimerImage";

interface IPropsHomeData {
  homeData: HomePageData | null;
}

const HomeScreen = ({ homeData }: IPropsHomeData) => {
  return (
    <>
      {homeData?.announcementBanner?.status == "1" && (
        <ImageDisclaimer homeDisclaimerData={homeData?.announcementBanner} />
      )}
      <HomeBanner homeBannerData={homeData?.banner} />
      <InfoGrid homeInfoGrid={homeData?.features} />
      <HomeOurSolution homeProductsData={homeData?.products} />
      <HomeMakeSec homeMakeData={homeData?.about} />
      <HomeProjectSec homeProjectData={homeData?.projects} />
      <HomeBuilding homeBuildingData={homeData?.csr} />
      <HomeNewsRoom homeNewsroomData={homeData?.newsroom} />
    </>
  );
};
export default HomeScreen;
