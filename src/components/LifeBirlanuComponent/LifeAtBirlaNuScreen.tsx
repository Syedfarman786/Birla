"use client";
import AboutBanner from "../../components/AboutComponent/AboutBanner"
import AboutPagePagination from "../../components/AboutComponent/AboutPagePagination";
import BuildingFoundation from "../../components/LifeBirlanuComponent/BuildingFoundation";
import PeopleBirlaNu from "../../components/LifeBirlanuComponent/PeopleBirlaNu";
import { LifeBirlaNu } from "@/services/types/lifeBirlaNuPageType";
import "./style.css";
import HomeCustomerSection from "@/components/HomeComponents/HomeCustomerSection";

interface IPropsPeopleData {
    peopleData: LifeBirlaNu | null;
}

const LifeAtBirlaNuScreen = ({ peopleData }: IPropsPeopleData) => {

    const breadcrumbData = [
        { label: "Home", href: "/" },
        { label: "Life At BirlaNu" }
    ]
    return (
        <>
            <AboutBanner heading={peopleData?.banner.title} description={peopleData?.banner.description} mobileImg={peopleData?.banner.mobileBannerImage} desktopImg={peopleData?.banner.desktopBannerImage} status={peopleData?.banner.status} />
            <AboutPagePagination items={breadcrumbData} />
            <BuildingFoundation lifeFoundation={peopleData?.foundation} />
            <PeopleBirlaNu lifePeople={peopleData?.peopleAtBirulaNu} />
            <HomeCustomerSection testimonialData={peopleData?.employees?.testimonials} testimonialDataStatus={peopleData?.employees?.status} testimonialDataHeading={peopleData?.employees.heading} type={true} />
        </>
    )
}

export default LifeAtBirlaNuScreen;