import AboutPagePagination from "@/components/AboutComponent/AboutPagePagination";
import CommitteBanner from "@/components/CommitteeCompositionComponent/CommitteBanner";
import ContactInstitutionInvestor from "./ContactInstitutionInvestor";
import ContactShareHolder from "./ContactShareHolder";
import ContactShareSubSection from "./ContactShareSubSection";
import { InvestorContactData } from "@/services/types/investorContactPageType";
import "./style.css";

interface IPropsInvestor{
    investorData ?: InvestorContactData 
}

const InvestorContact = ({investorData} : IPropsInvestor) => {

    const WEB_BASE_URL = process.env.NEXT_PUBLIC_WEB_BASE_URL;

    const breadcrumbData = [
        { label: "Home", href: "/" },
        { label: "Investors", href: `${WEB_BASE_URL}/investor`},
        { label: investorData?.data.title },
    ];

    return (
        <>
            <CommitteBanner heading={investorData?.data.title} />
            <AboutPagePagination items={breadcrumbData} />
            <ContactShareHolder shareHolderData={investorData?.data.section1} />
            <ContactShareSubSection shareSubData={investorData?.data.section2} />
            <ContactInstitutionInvestor shareInvestorData={investorData?.data.section3} />
        </>
    )
}

export default InvestorContact;