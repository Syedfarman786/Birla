"use client";
import React, { useEffect, useState } from "react";
import AboutBanner from "../../components/AboutComponent/AboutBanner";
import AboutPagePagination from "../../components/AboutComponent/AboutPagePagination";
import Link from "next/link";
import DirectBenificiarSec from "../../components/CsrComponent/DirectBeneficiarSec";
import HealthAndWellness from "../../components/CsrComponent/HealthAndWellness";
import EducationSec from "../../components/CsrComponent/EducationSec";
import { PageService } from "@/services/api/endpoints/pageService";
import { CSRPageData } from "@/services/types/csrPageType";
import { usePageContent } from "@/utils/hooks/usePageContent";
import NotFound from "@/app/[...not-found]/page";

interface IPropsCSRData {
    csrData : CSRPageData | null;
}

const CSRScreen = ({csrData} : IPropsCSRData) => {

    // const { data } = usePageContent("/csr");
    // const [csrData, setCSRData] = useState<CSRPageData | null>(null)

    // const getCSRData = async() => {
    //     const response = await PageService.getPageContent<CSRPageData>("/csr");
    //     // console.log(response, "----------response");
    //     setCSRData(response);
    // }

    // useEffect(() => {
    //     getCSRData();
    // }, [])

    const breadcrumbData = [
        { label: "Home", href: "/" },
        { label: csrData?.banner.title },
    ];

    return (
        <>
            {/* {notFound ? NotFound : (
                <> */}
                    <AboutBanner heading={csrData?.banner.title} description={csrData?.banner.description} desktopImg={csrData?.banner.desktopBannerImage} mobileImg={csrData?.banner.mobileBannerImage} status={csrData?.banner.status} />
                    <AboutPagePagination items={breadcrumbData} />
                    {/* <Link href="#" className="fixes-label">Reach us</Link> */}
                    <DirectBenificiarSec benefitData={csrData?.about} />
                    <HealthAndWellness healthData={csrData?.health} />
                    <EducationSec educationData={csrData?.community} />
                {/* </>
            )} */}
        </>
    );

}

export default CSRScreen;