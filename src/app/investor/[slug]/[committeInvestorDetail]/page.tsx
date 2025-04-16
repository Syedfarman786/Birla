import { PageService } from "@/services/api/endpoints/pageService";
import "../../../../components/CommitteeInvestorDetailComponent/style.css";
import { CommitteeDetail } from "@/services/types/committeeDetailPageType";
import CommitteInvestorDetailScreen from "@/components/CommitteeInvestorDetailComponent/CommitteInvestorDetailScreen";
import NotFound from "@/app/[...not-found]/page";

export async function generateMetadata({ params }: { params: Promise<{ slug: string, committeInvestorDetail: string }> }) {
  try {
    const resolvedParams = await params; // Await params to resolve it
    // console.log("Resolved Params:", resolvedParams); // Debugging

    if (!resolvedParams?.slug || !resolvedParams.committeInvestorDetail) {
      throw new Error("Category param is missing");
    }

    const directorSlug = resolvedParams.slug;
    const committeDetailSlug = resolvedParams.committeInvestorDetail;

    // console.log("Category Slug:", resolvedParams); // Debugging
    const homePageData = await PageService.getPageContent<CommitteeDetail>(`/investor/${directorSlug}/${committeDetailSlug}`);
    const canonicalUrl = `https://birlanu.com/investor/${directorSlug}/${committeDetailSlug}`;
    return {
      title: homePageData?.data?.meta?.metaTitle || "BirlaNu",
      description: homePageData?.data?.meta?.metaDescription || "Default description",
      // robots: homePageData?.data?.meta?.metaRobots || "index, follow",
      openGraph: {
        title: homePageData?.data?.meta?.ogTitle || homePageData?.data?.meta?.metaTitle || "Default OG Title",
        description: homePageData?.data?.meta?.ogDescription || homePageData?.data?.meta?.metaDescription || "Default OG Description",
        url: homePageData?.data?.meta?.ogUrl || "https://example.com",
        images: [{
          url: homePageData?.data?.meta?.ogImage || "/default-og-image.jpg",
        }],
      },
      twitter: {
        title: homePageData?.data?.meta?.twitterTitle || homePageData?.data?.meta?.metaTitle || "Default Twitter Title",
        description: homePageData?.data?.meta?.twitterDescription || homePageData?.data?.meta?.metaDescription || "Default Twitter Description",
        images: homePageData?.data?.meta?.twitterImage || "/default-twitter-image.jpg",
        card: homePageData?.data?.meta?.twitterCard || "summary",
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

export default async function CommitteInvestorDetailPage({ params }: { params: Promise<{ slug: string, committeInvestorDetail: string }> }) {

  try {
    const resolvedParams = await params; // Await params to resolve it

    if (!resolvedParams?.slug || !resolvedParams.committeInvestorDetail) {
      throw new Error("Category param is missing");
    }

    const directorSlug = resolvedParams.slug;
    const committeDetailSlug = resolvedParams.committeInvestorDetail;
    const response = await PageService.getPageContent<CommitteeDetail>(`/investor/${directorSlug}/${committeDetailSlug}`);

    // console.log(response, "--------response");

    if (!response) {
      return NotFound();
    }

    //return <SolutionScreen data={response.data} />;
    return <CommitteInvestorDetailScreen detailData={response} />
  } catch (error) {
    console.error("Category fetch error:", error);
    return NotFound();
  }
}

// const CommitteInvestorDetailPage = () => {
//     const params = useParams();
//     const router = useRouter();
//     const subCommittee = params.committeInvestorDetail as string;
//     const committee = params.slug as string;
//     // console.log(params, "--------params")
//     const WEB_BASE_URL = process.env.NEXT_PUBLIC_WEB_BASE_URL;

//     const [subCommitteeData, setSubCommitteeData] = useState<CommitteeDetail | null>(null)

//     const getInvestorDetailData = async() => {
//         const response = await PageService.getPageContent<CommitteeDetail>(`/investor/${committee}/${subCommittee}`)
//         // console.log(response, "-------response");
//         setSubCommitteeData(response)

//         if (response.status == 400) {
//             router.push(`/investor/${committee}`);
//         }
//     }

//     useEffect(() => {
//         getInvestorDetailData();
//     }, [])

//     const breadcrumbData = [
//         { label: "Home", href: "/" },
//         { label: "Investor", href: `${WEB_BASE_URL}/investor` },
//         { label: "Board Of Director", href: `${WEB_BASE_URL}/investor/board-of-directors` },
//         { label: subCommitteeData?.data.name },
//     ];

//     return (
//         <>
//             <CommitteBanner heading={subCommitteeData?.data.name} />
//             <AboutPagePagination items={subCommitteeData?.data.slug === "avanti-birla" ? [] : breadcrumbData} />
//             <BoardOfDetail informationDetail={subCommitteeData?.data} />
//             {/* <Link href="#" className="fixes-label">
//                 Reach us
//             </Link> */}
//         </>
//     );
// }

// export default CommitteInvestorDetailPage;