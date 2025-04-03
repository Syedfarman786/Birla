"use client";
import { PageService } from "@/services/api/endpoints/pageService";
import { useEffect, useState } from "react";
import HomeBanner from "./HomeBanner";
import InfoGrid from "./InfoGrid";
import HomeOurSolution from "./HomeOurSolution";
import HomeBuilding from "./HomeBuilding";
import HomeNewsRoom from "./HomeNewsRoom";
import HomeMakeSec from "./HomeMakeSec";
import HomeProjectSec from "./HomeProjectSec";
import { HomePageData } from "@/services/types/homePageTypes";

interface HomeContentProps {
    initialData: HomePageData | null;
}


const HomeScreen = () => {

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

    const meta = homePageData?.meta;

    return (
        <>

            {/* <Meta meta={homePageData?.meta} /> */}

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

export default HomeScreen;