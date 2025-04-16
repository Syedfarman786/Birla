import NotFound from "@/app/[...not-found]/page";
import InvestorSubSectionScreen from "@/components/InvestorComponent/InvestorSubSectionScreen";
import { PageService } from "@/services/api/endpoints/pageService";
import { BoardDirector, BoardOfDirectorPage } from "@/services/types/boardDirectorType";
import { BoardMeeting, BoardMeetingData } from "@/services/types/boardMeetingPageType";
import { CommitteeInvestor, CommitteePageData } from "@/services/types/committeeInvestorPageType";
import { InvestorContactData, InvestorPageData } from "@/services/types/investorContactPageType";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {

    try {
        const resolvedParams = await params; // Await params to resolve it
        // console.log("Resolved Params:", resolvedParams); // Debugging

        if (!resolvedParams?.slug) {
            throw new Error("Category param is missing");
        }

        const investorSlug = resolvedParams.slug; // Now category is resolved
        // console.log("Home Page Data:", investorSlug);
        const homePageData = await PageService.getPageContent<BoardMeeting | InvestorContactData | CommitteeInvestor | BoardDirector>(`investor/${investorSlug}`);
        const canonicalUrl = `https://birlanu.com/investor/${investorSlug}`;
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

export default async function InvestorSubSection({ params }: { params: Promise<{ slug: string }> }) {

    try {

        const resolvedParams = await params;
        if (!resolvedParams?.slug) {
            throw new Error("Category param is missing");
        }
        const investorSlug = resolvedParams.slug;
        const response = await PageService.getPageContent<BoardMeeting | InvestorContactData | CommitteeInvestor | BoardDirector>(`investor/${investorSlug}`);;

        // console.log(response, "--------response");

        if (!response) {
            return NotFound();
        }

        //return <SolutionScreen data={response.data} />;
        return <InvestorSubSectionScreen investorData={response} />
    } catch (error) {
        console.error("Category fetch error:", error);
        return NotFound();
    }
}

// const InvestorSubSection = () => {

//     const params = useParams()
//     const router = useRouter();
//     const slug = params["slug"] as string;
//     // console.log(params, "---------slug");

//     const [investorSubData, setInvestorSubData] = useState<BoardMeeting | InvestorContactData | CommitteeInvestor | BoardDirector | null>(null);

//     const getBoardMeetingData = async () => {
//         try {
//             const response = await PageService.getPageContent<BoardMeeting | InvestorContactData | CommitteeInvestor | BoardDirector>(`/investor/${slug}`);
//             // console.log(response, "------------response");
//             setInvestorSubData(response);

//             if (response.status === 400) {
//                 router.push("/investor");
//             }
//         } catch (error) {
//             console.error("Error fetching data:", error);
//             router.push("/investor"); // Redirect on error
//         }
//     }
//     useEffect(() => {
//         getBoardMeetingData();
//     }, [])

//     if (investorSubData?.template === "meeting") {
//         return <CommitteInvestorDetailPage boardMeetingData={investorSubData as BoardMeeting} />
//     }

//     if (investorSubData?.template === "investor") {
//         return <InvestorContact investorData={investorSubData as InvestorContactData} />
//     }

//     if (investorSubData?.template === "board-of-directors") {
//         return <DirectorBoardPage directorData={investorSubData as BoardDirector} />
//     }

//     if (investorSubData?.template === "committee-compositions") {
//         return <CommittePage committeeData={investorSubData as CommitteeInvestor} />;
//     }


// }

// export default InvestorSubSection;