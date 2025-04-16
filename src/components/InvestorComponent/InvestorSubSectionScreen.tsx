"use client"
import { PageService } from "@/services/api/endpoints/pageService";
import { BoardMeeting } from "@/services/types/boardMeetingPageType";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { InvestorContactData, InvestorPageData } from "@/services/types/investorContactPageType";
import { CommitteeInvestor } from "@/services/types/committeeInvestorPageType";
import { BoardDirector } from "@/services/types/boardDirectorType";
import DirectorBoardPage from "@/components/BoardOfDirectorComponent/DirectorsBoard";
import CommitteInvestorDetailPage from "../BoardMeetingComponent/BoardMeeting";
import InvestorContact from "../InvestorContactComponent/InvestorContact";
import CommittePage from "../CommitteeCompositionComponent/CommitteeComposition";
import { usePageContent } from "@/utils/hooks/usePageContent";
import NotFound from "@/app/[...not-found]/page";

// interface InvestorType {
//     data: BoardMeeting | InvestorPageData | CommitteeInvestor; // Add missing types if needed
//     message: string;
//     status: number;
//     template: string;
// }

interface IPropsInvestorData {
    investorData: BoardMeeting | InvestorContactData | CommitteeInvestor | BoardDirector | null;
}

const InvestorSubSectionScreen = ({investorData} : IPropsInvestorData) => {

    const params = useParams()
    const router = useRouter();
    const slug = params["slug"] as string;
    // console.log(params, "---------slug");

    // const { data } = usePageContent(`/investor/${slug}`);

    // const [investorSubData, setInvestorSubData] = useState<BoardMeeting | InvestorContactData | CommitteeInvestor | BoardDirector | null>(null);

    // const getBoardMeetingData = async () => {
    //     try {
    //         const response = await PageService.getPageContent<BoardMeeting | InvestorContactData | CommitteeInvestor | BoardDirector>(`/investor/${slug}`);
    //         // console.log(response, "------------response");
    //         setInvestorSubData(response);

    //         if (response.status === 400) {
    //             router.push("/investor");
    //         }
    //     } catch (error) {
    //         console.error("Error fetching data:", error);
    //         router.push("/investor"); // Redirect on error
    //     }
    // }
    // useEffect(() => {
    //     getBoardMeetingData();
    // }, [])

    // console.log(data, "-----------data");

    // if (notFound) {
    //     NotFound();
    // } else {
        if (investorData?.template === "meeting") {
            return <CommitteInvestorDetailPage boardMeetingData={investorData as BoardMeeting} />
        }

        if (investorData?.template === "investor") {
            return <InvestorContact investorData={investorData as InvestorContactData} />
        }

        if (investorData?.template === "board-of-directors") {
            return <DirectorBoardPage directorData={investorData as BoardDirector} />
        }

        if (investorData?.template === "committee-compositions") {
            return <CommittePage committeeData={investorData as CommitteeInvestor} />;
        }
    // }

}

export default InvestorSubSectionScreen;