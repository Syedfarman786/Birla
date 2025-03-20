import { CSRCommunity } from "@/services/types/csrPageType";
import React from "react";

interface IPropsEducation {
    educationData?: CSRCommunity
}

const EducationSec = ({ educationData }: IPropsEducation) => {

    // console.log(educationData, "----------educationData");

    if(!educationData?.status) return null;

    return (
        <div className="health-and-well-sec education-sec container_">
            <h2 className="main-heading">{educationData?.heading}</h2>
            <div className="mobile-medical-main-sec">
                <div className="mobile-medical-sec">
                    {educationData?.sections.map((item, index) => {
                        if(item.status === 0) return null;
                        return (
                            <div className="mobile-left-sec" key={index}>
                                <div className="mobile-left-img-sec">
                                    <img src={item.image} alt="" />
                                </div>
                                <div className="health-right-content-sec mb-10 md:mb-0">
                                    <h2 className="mt-6">{item.heading}</h2>
                                    <div className="mobile-number-main-sec">
                                        <div className="mobile-number-sec">
                                            <h3>{item.number}</h3>
                                            <p>{item.subtitle}</p>
                                        </div>
                                    </div>
                                    <p dangerouslySetInnerHTML={{ __html: item?.description || '' }} />
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    );
}

export default EducationSec;