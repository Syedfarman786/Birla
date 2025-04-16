import { CommitteeDetailData } from "@/services/types/committeeDetailPageType";
import React from "react";

interface IPropsInformationDetail {
    informationDetail?: CommitteeDetailData
}

const BoardOfDetail = ({ informationDetail }: IPropsInformationDetail) => {

    // console.log(informationDetail, "-----------detail")
    return (
        <>
            <div className="BoardOfDetailSec mb-20 mt-8">
                <div className="container_">
                    <h4 className="main-heading mb-5">{informationDetail?.pageHeading ? informationDetail.pageHeading : informationDetail?.departmentTitle}</h4>
                    <div className="BoardOfDetailSecInner">
                        <div className="CkBirlaSec">
                            <img src={informationDetail?.thumbnail} alt="" />
                            <div className="CkBirlaSecCOntent">
                                <h6 className="mb-3" style={{ fontFamily: "var(--AvenirLTStd-Heavy)" }}>{informationDetail?.name}</h6>
                                <h6 className="mb-6"> {informationDetail?.position} {informationDetail?.designation && "and"} {informationDetail?.designation}</h6>
                                <p>{informationDetail?.shortDescription}</p>
                            </div>
                        </div>
                        <div className="DetailFaqSec" dangerouslySetInnerHTML={{ __html: informationDetail?.description || "" }}>
                            {/* <ul>
                            <li>Orient Paper & Industries Limited, Non-executive Chairman</li>
                            <li>Orient Cement Limited, Non-executive Chairman</li>
                            <li>National Engineering Industries Limited, Non-executive Chairman</li>
                            <li>AVTEC Limited, Non-executive Director</li>
                            <li>Birla Brothers Private Limited, Non-executive Chairman</li>
                            <li>Orient Electric Limited, Non-executive Chairman</li>
                            <li>Neosym Industry Limited, Non-executive Chairman</li>
                            <li>Birlasoft Limited, Non-executive Director</li>
                            <li>Birla Soft Inc. U.S.A, Director</li>
                            <li>Birlasoft (U.K.) Ltd., London, Director</li>
                            <li>ASSAG, Switzerland, Director</li>
                        </ul> */}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default BoardOfDetail;