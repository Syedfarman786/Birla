import LifeAtBirlaNuScreen from "@/components/LifeBirlanuComponent/LifeAtBirlaNuScreen";
import { PageService } from "@/services/api/endpoints/pageService";
import { LifeBirlaNu } from "@/services/types/lifeBirlaNuPageType";
import NotFound from "../[...not-found]/page";


export async function generateMetadata() {
  try {
    const homePageData = await PageService.getPageContent<LifeBirlaNu>("life");
    const canonicalUrl = `https://birlanu.com/people`;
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

export default async function LifeAtBirlaNu() {

  try {
    const response = await PageService.getPageContent<LifeBirlaNu>("life");

    // console.log(response, "--------response");

    if (!response) {
      return NotFound();
    }

    //return <SolutionScreen data={response.data} />;
    return <LifeAtBirlaNuScreen peopleData={response} />
  } catch (error) {
    console.error("Category fetch error:", error);
    return NotFound();
  }
}

// const LifeAtBirlaNu = () => {

//     const [lifeBirlaNuData, setLifeBirlNuData] = useState<LifeBirlaNu | null>(null);

//     const getLifeAtBirlaNuData = async () => {
//         const response = await PageService.getPageContent<LifeBirlaNu>("/life");
//         // console.log(response, "-----------response");
//         setLifeBirlNuData(response);
//     }

//     useEffect(() => {
//         getLifeAtBirlaNuData();
//     }, [])

//     const LifeBirlaNuBannerContent = {
//         heading: "People@BirlaNu",
//         description: "",
//         img: "/img/about-us-banner.png"
//     }

//     const breadcrumbData = [
//         { label: "Home", href: "/" },
//         { label: "Life At BirlaNu" }
//     ]
//     return (
//         <>
//             <AboutBanner heading={lifeBirlaNuData?.banner.title} description={lifeBirlaNuData?.banner.description} mobileImg={lifeBirlaNuData?.banner.mobileBannerImage} desktopImg={lifeBirlaNuData?.banner.desktopBannerImage} status={lifeBirlaNuData?.banner.status} />
//             <AboutPagePagination items={breadcrumbData} />
//             <BuildingFoundation lifeFoundation={lifeBirlaNuData?.foundation} />
//             <PeopleBirlaNu lifePeople={lifeBirlaNuData?.peopleAtBirulaNu} />
//             <HomeCustomerSection testimonialData={lifeBirlaNuData?.employees?.testimonials} testimonialDataStatus={lifeBirlaNuData?.employees?.status} testimonialDataHeading={lifeBirlaNuData?.employees.heading} type={true} />
//             {/* <EmployeeSpeak lifeEmployee={lifeBirlaNuData?.employees} /> */}
//             {/* <Link href="#" className="fixes-label">
//                 Reach us
//             </Link> */}
//         </>
//     )
// }

// export default LifeAtBirlaNu;