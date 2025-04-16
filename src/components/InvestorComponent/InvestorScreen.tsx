"use client"
import React, { useEffect, useState } from 'react';
import AboutBanner from "../../components/AboutComponent/AboutBanner";
import Link from 'next/link';
import AboutPagePagination from "../../components/AboutComponent/AboutPagePagination";
import InvestorPageTabSec from "../../components/InvestorComponent/InvestorPageTabSec";
import CorporateGovernance from '../../components/InvestorComponent/CorporateGovernance';
import ImageReport from '../../components/InvestorComponent/ImageReport';
import { PageService } from '@/services/api/endpoints/pageService';
import { InvestorPageData } from '@/services/types/investorPageType';
import "../../components/InvestorComponent/style.css";
import { usePageContent } from '@/utils/hooks/usePageContent';
import NotFound from '@/app/[...not-found]/page';

interface IPropsInvestorData {
    investorData: InvestorPageData | null; 
}

const InvestorScreen = ({investorData} : IPropsInvestorData) => {

    // const { data } = usePageContent("/investor");
    // const [investorData, setInvestorData] = useState<InvestorPageData | null>(null);

    // const getInvestorData = async() => {
    //     const response = await PageService.getPageContent<InvestorPageData>("/investor")
    //     // console.log(response, "------response");
    //     setInvestorData(response)
    // }

    const breadcrumbData = [
        { label: "Home", href: "/" },
        { label: investorData?.banner.title }
    ];

    // useEffect(() => {
    //     getInvestorData();
    // }, [])

    return (
        <>
            {/* {notFound ? NotFound() : (
                <> */}
                    <AboutBanner heading={investorData?.banner.title} description={investorData?.banner.description} mobileImg={investorData?.banner.mobileBannerImage} desktopImg={investorData?.banner.desktopBannerImage} status={investorData?.banner.status} />
                    <AboutPagePagination items={breadcrumbData} />
                    <InvestorPageTabSec financialData={investorData?.financialInfo} />
                    <ImageReport reportData={investorData?.insights} />
                    <CorporateGovernance governanceData={investorData?.governance} />
                {/* </>
            )} */}
            {/* <Link href="#" className="fixes-label">
                Reach us
            </Link> */}
        </>
    );
};

export default InvestorScreen;