import { CSRAbout } from "@/services/types/csrPageType";
import React from "react";

interface IPropsBenefitData {
    benefitData?: CSRAbout
}

const DirectBenificiarSec = ({ benefitData }: IPropsBenefitData) => {

    // console.log(benefitData, "------------benefitData");

    if (!benefitData?.status) return null;

    return (
        <div className="benefiar-sec">
            <div className="container_">
                <div className="mobile-medical-sec mb-20 xs:mb-10">
                    <div className="mobile-right-sec">
                        <h2 className="mb-3">{benefitData?.title}</h2>
                        <p dangerouslySetInnerHTML={{ __html: benefitData?.description || '' }} />
                    </div>
                    <div className="mobile-left-sec">
                        <img
                            src={benefitData?.aboutImage}
                            alt=""
                            className="h-48 md:h-64 lg:h-80 xl:h-96 object-cover"
                        />
                    </div>
                </div>


                <div className={`direct-sec ${benefitData.section.left.status === 1 && benefitData.section.right.status !== 1
                        ? "!flex justify-center"
                        : ""
                    }`}>
                    {benefitData.section.left.status === 1 && (

                        <div className="direct-sec-left">
                            <img src={benefitData?.section.left.image} alt="" />
                            <div className="direct-left-content">
                                <h3>{benefitData?.section.left.title}</h3>
                                <p>{benefitData?.section.left.description}</p>
                            </div>
                        </div>
                    )}
                    {benefitData.section.right.status === 1 && (

                        <div className="direct-sec-right">
                            <img src={benefitData?.section.right.image} alt="" />
                            <div className="direct-left-content">
                                <h3>{benefitData?.section.right.title}</h3>
                                <p>{benefitData?.section.right.description}</p>
                            </div>
                        </div>
                    )}
                </div>
                <div className="beneficiar-content">
                    <p dangerouslySetInnerHTML={{ __html: benefitData?.lastDescription || '' }} />
                </div>

            </div>
        </div>
    )
}

export default DirectBenificiarSec;
