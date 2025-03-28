"use client"
import { PageService } from "@/services/api/endpoints/pageService";
import { BoardMeeting } from "@/services/types/boardMeetingPageType";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import InvestorContact from "../../../components/InvestorContactComponent/InvestorContact";
import CommitteInvestorDetailPage from "../../../components/BoardMeetingComponent/BoardMeeting";
import { InvestorContactData, InvestorPageData } from "@/services/types/investorContactPageType";
import CommittePage from "../../../components/CommitteeCompositionComponent/CommitteeComposition";
import { CommitteeInvestor } from "@/services/types/committeeInvestorPageType";
import { BoardDirector } from "@/services/types/boardDirectorType";
import DirectorBoardPage from "@/components/BoardOfDirectorComponent/DirectorsBoard";

interface InvestorType {
    data: BoardMeeting | InvestorPageData | CommitteeInvestor; // Add missing types if needed
    message: string;
    status: number;
    template: string;
}

const InvestorSubSection = () => {

    const params = useParams()
    const router = useRouter();
    const slug = params["slug"] as string;
    // console.log(params, "---------slug");

    const [investorSubData, setInvestorSubData] = useState<BoardMeeting | InvestorContactData | CommitteeInvestor | BoardDirector | null>(null);

    const getBoardMeetingData = async () => {
        try {
            const response = await PageService.getPageContent<BoardMeeting | InvestorContactData | CommitteeInvestor | BoardDirector>(`/investor/${slug}`);
            // console.log(response, "------------response");
            setInvestorSubData(response);

            if (response.status === 400) {
                router.push("/investor");
            }
        } catch (error) {
            console.error("Error fetching data:", error);
            router.push("/investor"); // Redirect on error
        }
    }
    useEffect(() => {
        getBoardMeetingData();
    }, [])

    if (investorSubData?.template === "meeting") {
        return <CommitteInvestorDetailPage boardMeetingData={investorSubData as BoardMeeting} />
    }

    if (investorSubData?.template === "investor") {
        return <InvestorContact investorData={investorSubData as InvestorContactData} />
    }

    if (investorSubData?.template === "board-of-directors") {
        return <DirectorBoardPage directorData={investorSubData as BoardDirector} />
    }

    if (investorSubData?.template === "committee-compositions") {
        return <CommittePage committeeData={investorSubData as CommitteeInvestor} />;
    }


}

export default InvestorSubSection;