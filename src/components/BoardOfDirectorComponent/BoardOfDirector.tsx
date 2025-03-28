import React from "react";
import { CommitteePageData } from "@/services/types/committeeInvestorPageType";
import Link from "next/link";
import { useParams } from "next/navigation";
import { BoardOfDirectorPage } from "@/services/types/boardDirectorType";

interface IPropsBoard {
    boardData ?: BoardOfDirectorPage
}

const BoardOfDirector = ({ boardData }: IPropsBoard) => {
    // console.log(boardData, "-------------borrd")
    const params = useParams();
    const committee = params.slug as string;
    // console.log(committee, "----params")
    return (
        <>
            <div className="BoardOfDirectorSec my-12">
                <div className="container_">
                    <h3 className="main-heading mb-10">{boardData?.firstDeparment.title}</h3>
                    <div className="BoardOfDirectorSec-inner">
                        {boardData?.firstCommittees.map((item, index) => {
                            if(!item.isActive) return null;
                            return (
                                <div className="committeProfile" key={index}>
                                    <img src={item.thumbnail} alt="" />
                                    <div className="CommitteProfileContent">
                                        <p className="font-bold text-lg">{item.name}</p>
                                        <p>{item.position}</p>
                                        <p>{item.din}</p>
                                        <Link href={`/investor/committee-compositions/${item.slug}`} className="font-semibold">Brief profile
                                            <svg xmlns="http://www.w3.org/2000/svg" width="15.333" height="15.333" viewBox="0 0 15.333 15.333">
                                                <g id="noun-arrow-top-right-1916299" transform="translate(-6.808 -7)">
                                                    <path id="Path_735" data-name="Path 735" d="M8.935,7.752a.752.752,0,0,0,.752.752h9.885L7.028,21.049a.752.752,0,0,0,1.064,1.064L20.636,9.568v9.885a.752.752,0,0,0,1.5,0V7.752A.752.752,0,0,0,21.389,7H9.687A.752.752,0,0,0,8.935,7.752Z" transform="translate(0)" />
                                                </g>
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                            )
                        })}
                        {/* <CommittieProfile />
                    <CommittieProfile />
                    <CommittieProfile />
                    <CommittieProfile />
                    <CommittieProfile />
                    <CommittieProfile />
                    <CommittieProfile />
                    <CommittieProfile /> */}
                    </div>
                </div>
            </div>
        </>
    );
}

export default BoardOfDirector;