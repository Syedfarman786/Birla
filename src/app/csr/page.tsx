import { PageService } from "@/services/api/endpoints/pageService";
import "../../components/CsrComponent/style.css";
import { CSRPageData } from "@/services/types/csrPageType";
import CSRScreen from "@/components/CsrComponent/CSRScreen";
import NotFound from "../[...not-found]/page";

export async function generateMetadata() {
    try {
      const homePageData = await PageService.getPageContent<CSRPageData>("csr");
      const canonicalUrl = `https://birlanu.com/csr`;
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
  
  export default async function CsrPage() {

    try {
      const response = await PageService.getPageContent<CSRPageData>("csr");
  
      // console.log(response, "--------response");
  
      if (!response) {
        return NotFound();
      }
  
      //return <SolutionScreen data={response.data} />;
      return <CSRScreen csrData={response} />
    } catch (error) {
      console.error("Category fetch error:", error);
      return NotFound();
    }
  }


// const CsrPage = () => {

//     const [csrData, setCSRData] = useState<CSRPageData | null>(null)

//     const getCSRData = async() => {
//         const response = await PageService.getPageContent<CSRPageData>("/csr");
//         // console.log(response, "----------response");
//         setCSRData(response);
//     }

//     useEffect(() => {
//         getCSRData();
//     }, [])

// const breadcrumbData = [
//     { label: "Home", href: "/" },
//     { label: csrData?.banner.title },
// ];

// return (
//     <>
//     <AboutBanner heading={csrData?.banner.title} description={csrData?.banner.description} desktopImg={csrData?.banner.desktopBannerImage} mobileImg={csrData?.banner.mobileBannerImage} status={csrData?.banner.status} />
//     <AboutPagePagination items={breadcrumbData} />
//     {/* <Link href="#" className="fixes-label">Reach us</Link> */}
//     <DirectBenificiarSec benefitData={csrData?.about} />
//     <HealthAndWellness healthData={csrData?.health} />
//     <EducationSec educationData={csrData?.community} />
//     </>
// );

// }

// export default CsrPage;