import { CategoryData } from "@/services/types/categoryPageType";
import SolutionScreen from "./SolutionScreen";
import PrivacyPolicyScreen from "../SecurityComponent/SecurityScreen";
import { PrivacyData } from "@/services/types/privacyDataTypes";

interface IPropsInvestorData {
    data : CategoryData | PrivacyData | null;
}

const DynamicPageData = ({ data }: IPropsInvestorData) => {
    if (data?.template === "category") {
        return <SolutionScreen categoryData={data as CategoryData} />
    } 
    if (data?.template === "page") {
        return <PrivacyPolicyScreen privacyData={data as PrivacyData} />
        // if (data?.data?.slug === "privacy-policy") {
        //     return <PrivacyPolicyScreen privacyData={data as PrivacyData} />
        // }
        // if (data?.data?.slug === "intellectual-property") {
        //     return <IntellectualPropertyScreen privacyData={data as PrivacyData} />
        // }
    }
}

export default DynamicPageData;