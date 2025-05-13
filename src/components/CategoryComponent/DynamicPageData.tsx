import { CategoryData } from "@/services/types/categoryPageType";
import SolutionScreen from "./SolutionScreen";
import PrivacyPolicyScreen from "../SecurityComponent/SecurityScreen";
import { PrivacyData } from "@/services/types/privacyDataTypes";
import { ProductDetailData } from "@/services/types/productDetailType";
import ProductDetailScreen from "../ProductComponent/ProductDetailScreen";

interface IPropsInvestorData {
    data : CategoryData | PrivacyData | ProductDetailData | null;
}

const DynamicPageData = ({ data }: IPropsInvestorData) => {
    if (data?.template === "category") {
        return <SolutionScreen categoryData={data as CategoryData} />
    } 
    if (data?.template === "page") {
        return <PrivacyPolicyScreen privacyData={data as PrivacyData} />
    }
    if (data?.template === "product"){
        return <ProductDetailScreen productData={data as ProductDetailData} />
    }
}

export default DynamicPageData;