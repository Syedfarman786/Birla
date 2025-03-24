"use client"
import Link from "next/link";
import AboutPagePagination from "@/components/AboutComponent/AboutPagePagination";
import CommitteBanner from "@/components/CommitteeCompositionComponent/CommitteBanner";
import ContactInstitutionInvestor from "./ContactInstitutionInvestor";
import ContactShareHolder from "./ContactShareHolder";
import ContactShareSubSection from "./ContactShareSubSection";
import { PageService } from "@/services/api/endpoints/pageService";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { InvestorContactData } from "@/services/types/investorContactPageType";
import "./style.css";

interface IPropsInvestor{
    investorData ?: InvestorContactData 
}

const InvestorContact = ({investorData} : IPropsInvestor) => {

    console.log(investorData, "---------investorData");

    // const params = useParams()
    // const router = useRouter();
    // const investorContact = params["investor-contact"] as string;
    // console.log(investorContact, "---------slug");
    // const [boardMeetingData, setBoardMeetingData] = useState(null);

    // const getInvestorContact = async () => {
    //     const response = await PageService.getPageContent("investor/investor-contact")
    //     console.log(response, "----------investor");
    // }

    // useEffect(() =>{
    //     getInvestorContact();
    // }, [])

    const breadcrumbData = [
        { label: "Home" },
        { label: "Investors" },
        { label: "Investor Contact", href: "/investor-contact" },
    ];

    return (
        <>
            <CommitteBanner heading={investorData?.data.title} />
            <AboutPagePagination items={breadcrumbData} />
            <ContactShareHolder shareHolderData={investorData?.data.section1} />
            <ContactShareSubSection shareSubData={investorData?.data.section2} />
            <ContactInstitutionInvestor shareInvestorData={investorData?.data.section3} />
            {/* <Link href="#" className="fixes-label">
                Reach us
            </Link> */}
        </>
    )
}

export default InvestorContact;