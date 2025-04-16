"use client";
import Link from "next/link";
import AboutBanner from "../../components/AboutComponent/AboutBanner"
import AboutPagePagination from "../../components/AboutComponent/AboutPagePagination";
import BuildingFoundation from "../../components/LifeBirlanuComponent/BuildingFoundation";
import EmployeeSpeak from "../../components/LifeBirlanuComponent/EmployeeSpeak";
import PeopleBirlaNu from "../../components/LifeBirlanuComponent/PeopleBirlaNu";
import { PageService } from "@/services/api/endpoints/pageService";
import { useEffect, useState } from "react";
import { LifeBirlaNu } from "@/services/types/lifeBirlaNuPageType";
import "../../components/LifeBirlanuComponent/style.css";
import HomeCustomerSection from "@/components/HomeComponents/HomeCustomerSection";
import { CategoryTestimonials } from "@/services/types/categoryPageType";
import { usePageContent } from "@/utils/hooks/usePageContent";
import NotFound from "@/app/[...not-found]/page";

interface IPropsPeopleData {
    peopleData : LifeBirlaNu | null;
}

const LifeAtBirlaNuScreen = ({peopleData} : IPropsPeopleData) => {

    // const [lifeBirlaNuData, setLifeBirlNuData] = useState<LifeBirlaNu | null>(null);
    // const { data } = usePageContent("/life");

    // const getLifeAtBirlaNuData = async () => {
    //     const response = await PageService.getPageContent<LifeBirlaNu>("/life");
    //     // console.log(response, "-----------response");
    //     setLifeBirlNuData(response);
    // }

    // useEffect(() => {
    //     getLifeAtBirlaNuData();
    // }, [])

    // const LifeBirlaNuBannerContent = {
    //     heading: "People@BirlaNu",
    //     description: "",
    //     img: "/img/about-us-banner.png"
    // }

    const breadcrumbData = [
        { label: "Home", href: "/" },
        { label: "Life At BirlaNu" }
    ]
    return (
        <>
            {/* {notFound ? NotFound() : (
                <> */}
                    <AboutBanner heading={peopleData?.banner.title} description={peopleData?.banner.description} mobileImg={peopleData?.banner.mobileBannerImage} desktopImg={peopleData?.banner.desktopBannerImage} status={peopleData?.banner.status} />
                    <AboutPagePagination items={breadcrumbData} />
                    <BuildingFoundation lifeFoundation={peopleData?.foundation} />
                    <PeopleBirlaNu lifePeople={peopleData?.peopleAtBirulaNu} />
                    <HomeCustomerSection testimonialData={peopleData?.employees?.testimonials} testimonialDataStatus={peopleData?.employees?.status} testimonialDataHeading={peopleData?.employees.heading} type={true} />
                {/* </>
            )} */}
            {/* <EmployeeSpeak lifeEmployee={lifeBirlaNuData?.employees} /> */}
            {/* <Link href="#" className="fixes-label">
                Reach us
            </Link> */}
        </>
    )
}

export default LifeAtBirlaNuScreen;