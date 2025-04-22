"use client"
import React from 'react';
import AboutBanner from "../../components/AboutComponent/AboutBanner";
import AboutPagePagination from "../../components/AboutComponent/AboutPagePagination";
import InvestorPageTabSec from "../../components/InvestorComponent/InvestorPageTabSec";
import CorporateGovernance from '../../components/InvestorComponent/CorporateGovernance';
import ImageReport from '../../components/InvestorComponent/ImageReport';
import { InvestorPageData } from '@/services/types/investorPageType';
import "./style.css";

interface IPropsInvestorData {
    investorData: InvestorPageData | null;
}

const InvestorScreen = ({ investorData }: IPropsInvestorData) => {

    const breadcrumbData = [
        { label: "Home", href: "/" },
        { label: "Investors" }
    ];

    return (
        <>
            <AboutBanner heading={investorData?.banner.title} description={investorData?.banner.description} mobileImg={investorData?.banner.mobileBannerImage} desktopImg={investorData?.banner.desktopBannerImage} status={investorData?.banner.status} />
            <AboutPagePagination items={breadcrumbData} />
            <InvestorPageTabSec financialData={investorData?.financialInfo} />
            <ImageReport reportData={investorData?.insights} />
            <CorporateGovernance governanceData={investorData?.governance} />
        </>
    );
};

export default InvestorScreen;