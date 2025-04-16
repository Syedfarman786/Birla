import InvestorScreen from "@/components/InvestorComponent/InvestorScreen";
import { PageService } from "@/services/api/endpoints/pageService";
import { InvestorPageData } from "@/services/types/investorPageType";
import NotFound from "../[...not-found]/page";


export async function generateMetadata() {
    try {
      const homePageData = await PageService.getPageContent<InvestorPageData>("/investor");
      const canonicalUrl = `https://birlanu.com/investor`;
      return {
        title: homePageData?.meta?.metaTitle || "BirlaNu",
        description: homePageData?.meta?.metaDescription || "Default description",
        // robots: homePageData?.meta?.metaRobots || "index, follow",
        openGraph: {
          title: homePageData?.meta?.ogTitle || homePageData?.meta?.metaTitle || "Default OG Title",
          description: homePageData?.meta?.ogDescription || homePageData?.meta?.metaDescription || "Default OG Description",
          url: homePageData?.meta?.ogUrl || "https://example.com",
          images: [{
            url: homePageData?.meta?.ogImage || "/default-og-image.jpg",
          }],
        },
        twitter: {
          title: homePageData?.meta?.twitterTitle || homePageData?.meta?.metaTitle || "Default Twitter Title",
          description: homePageData?.meta?.twitterDescription || homePageData?.meta?.metaDescription || "Default Twitter Description",
          images: homePageData?.meta?.twitterImage || "/default-twitter-image.jpg",
          card: homePageData?.meta?.twitterCard || "summary",
        },
        alternates: {
          canonical: canonicalUrl,
        },
        // ... other metadata fields
      };
    } catch (error) {
      return {
        title: "BirlaNu",
        description: "Default description",
      };
    }
  }
  
  export default async function InvestorPage() {

    try {
      const response = await PageService.getPageContent<InvestorPageData>("/investor");
  
      // console.log(response, "--------response");
  
      if (!response) {
        return NotFound();
      }
  
      //return <SolutionScreen data={response.data} />;
      return <InvestorScreen investorData={response} />
    } catch (error) {
      console.error("Category fetch error:", error);
      return NotFound();
    }
  }



// const InvestorPage = () => {
    
//     const [investorData, setInvestorData] = useState<InvestorPageData | null>(null);
    
//     const getInvestorData = async() => {
//         const response = await PageService.getPageContent<InvestorPageData>("/investor")
//         // console.log(response, "------response");
//         setInvestorData(response)
//     }

//     const breadcrumbData = [
//         { label: "Home", href: "/" },
//         { label: investorData?.banner.title }
//     ];

//     useEffect(() => {
//         getInvestorData();
//     }, [])

//     return (
//         <>
//             <AboutBanner heading={investorData?.banner.title} description={investorData?.banner.description} mobileImg={investorData?.banner.mobileBannerImage} desktopImg={investorData?.banner.desktopBannerImage} status={investorData?.banner.status} />
//             <AboutPagePagination items={breadcrumbData} />
//             <InvestorPageTabSec financialData={investorData?.financialInfo} />
//             <ImageReport reportData={investorData?.insights} />
//             <CorporateGovernance governanceData={investorData?.governance} />
//             {/* <Link href="#" className="fixes-label">
//                 Reach us
//             </Link> */}
//         </>
//     );
// };

// export default InvestorPage;
