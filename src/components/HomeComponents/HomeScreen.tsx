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
import { usePageContent } from "@/utils/hooks/usePageContent";
import NotFound from "@/app/[...not-found]/page";

interface IPropsHomeData {
    homeData: HomePageData | null;
}


const HomeScreen = ({homeData} : IPropsHomeData) => {

    // const { data } = usePageContent("/home");
    // const [homePageData, setHomePageData] = useState<HomePageData | null>(null);


    // const homeData = async () => {
    //     try {
    //         const responseData = await PageService.getPageContent<HomePageData>("/home");
    //         // console.log(responseData, "---------responseData");
    //         setHomePageData(responseData);
    //     } catch (error) {
    //         console.log("Error fetching page data:", error);
    //     }
    // }

    // useEffect(() => {
    //     homeData();
    // }, [])

    // const meta = data?.meta;

    return (
        <>
            {/* {notFound  ? NotFound() : (
                <> */}
                    {/* <Meta meta={homePageData?.meta} /> */}

                    <HomeBanner homeBannerData={homeData?.banner} />
                    <InfoGrid homeInfoGrid={homeData?.features} />
                    <HomeOurSolution homeProductsData={homeData?.products} />
                    <HomeMakeSec homeMakeData={homeData?.about} />
                    <HomeProjectSec homeProjectData={homeData?.projects} />
                    <HomeBuilding homeBuildingData={homeData?.csr} />
                    <HomeNewsRoom homeNewsroomData={homeData?.newsroom} />
                {/* </>
            )} */}
            {/* <AlertPopUp /> */}
            {/* <PopUp /> */}
            {/* <Link href="/contact-us" className="fixes-label">
            Reach us
          </Link> */}
        </>
    );
};

export default HomeScreen;