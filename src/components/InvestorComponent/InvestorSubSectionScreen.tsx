import { BoardMeeting } from "@/services/types/boardMeetingPageType";
import { InvestorContactData } from "@/services/types/investorContactPageType";
import { CommitteeInvestor } from "@/services/types/committeeInvestorPageType";
import { BoardDirector } from "@/services/types/boardDirectorType";
import DirectorBoardPage from "@/components/BoardOfDirectorComponent/DirectorsBoard";
import CommitteInvestorDetailPage from "../BoardMeetingComponent/BoardMeeting";
import InvestorContact from "../InvestorContactComponent/InvestorContact";
import CommittePage from "../CommitteeCompositionComponent/CommitteeComposition";

interface IPropsInvestorData {
    investorData: BoardMeeting | InvestorContactData | CommitteeInvestor | BoardDirector | null;
}

const InvestorSubSectionScreen = ({ investorData }: IPropsInvestorData) => {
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
}

export default InvestorSubSectionScreen;