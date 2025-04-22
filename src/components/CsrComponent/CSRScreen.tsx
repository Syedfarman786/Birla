"use client";
import React from "react";
import AboutBanner from "../../components/AboutComponent/AboutBanner";
import AboutPagePagination from "../../components/AboutComponent/AboutPagePagination";
import DirectBenificiarSec from "../../components/CsrComponent/DirectBeneficiarSec";
import HealthAndWellness from "../../components/CsrComponent/HealthAndWellness";
import EducationSec from "../../components/CsrComponent/EducationSec";
import { CSRPageData } from "@/services/types/csrPageType";
import "./style.css";

interface IPropsCSRData {
    csrData: CSRPageData | null;
}

const CSRScreen = ({ csrData }: IPropsCSRData) => {

    const breadcrumbData = [
        { label: "Home", href: "/" },
        { label: csrData?.banner.title },
    ];

    return (
        <>
            <AboutBanner heading={csrData?.banner.title} description={csrData?.banner.description} desktopImg={csrData?.banner.desktopBannerImage} mobileImg={csrData?.banner.mobileBannerImage} status={csrData?.banner.status} />
            <AboutPagePagination items={breadcrumbData} />
            <DirectBenificiarSec benefitData={csrData?.about} />
            <HealthAndWellness healthData={csrData?.health} />
            <EducationSec educationData={csrData?.community} />
        </>
    );

}

export default CSRScreen;