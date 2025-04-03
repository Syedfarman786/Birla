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

const LifeAtBirlaNuScreen = () => {

    const [lifeBirlaNuData, setLifeBirlNuData] = useState<LifeBirlaNu | null>(null);

    const getLifeAtBirlaNuData = async () => {
        const response = await PageService.getPageContent<LifeBirlaNu>("/life");
        // console.log(response, "-----------response");
        setLifeBirlNuData(response);
    }

    useEffect(() => {
        getLifeAtBirlaNuData();
    }, [])

    const LifeBirlaNuBannerContent = {
        heading: "People@BirlaNu",
        description: "",
        img: "/img/about-us-banner.png"
    }

    const breadcrumbData = [
        { label: "Home", href: "/" },
        { label: "Life At BirlaNu" }
    ]
    return (
        <>
            <AboutBanner heading={lifeBirlaNuData?.banner.title} description={lifeBirlaNuData?.banner.description} mobileImg={lifeBirlaNuData?.banner.mobileBannerImage} desktopImg={lifeBirlaNuData?.banner.desktopBannerImage} status={lifeBirlaNuData?.banner.status} />
            <AboutPagePagination items={breadcrumbData} />
            <BuildingFoundation lifeFoundation={lifeBirlaNuData?.foundation} />
            <PeopleBirlaNu lifePeople={lifeBirlaNuData?.peopleAtBirulaNu} />
            <HomeCustomerSection testimonialData={lifeBirlaNuData?.employees?.testimonials} testimonialDataStatus={lifeBirlaNuData?.employees?.status} testimonialDataHeading={lifeBirlaNuData?.employees.heading} type={true} />
            {/* <EmployeeSpeak lifeEmployee={lifeBirlaNuData?.employees} /> */}
            {/* <Link href="#" className="fixes-label">
                Reach us
            </Link> */}
        </>
    )
}

export default LifeAtBirlaNuScreen;