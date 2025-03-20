import { CSRHealth } from "@/services/types/csrPageType";
import React from "react";

interface IPropsHealth {
    healthData?: CSRHealth
}

const HealthAndWellness = ({ healthData }: IPropsHealth) => {

    // console.log(healthData, "-----------health");

    if(!healthData?.status) return null;

    return (
        <div className="health-and-well-sec health-and-well-sec-main-sec">
            <div className="container_">
                <h2 className="main-heading">{healthData?.heading}</h2>
                <div className="mobile-medical-main-sec">
                    {healthData?.sections.map((item, index) => {
                        if(item.status === 0) return null;
                        return (
                            <div className="mobile-medical-sec" key={index}>

                                {index % 2 === 0 && (
                                    <div className="mobile-left-sec">
                                        <img src={item.image} alt="" />
                                    </div>
                                )}

                                <div className="mobile-right-sec">
                                    <h2>{item.heading}</h2>
                                    <div className="mobile-number-main-sec">
                                        <div className="mobile-number-sec">
                                            <h3>{item.number1}</h3>
                                            <p>{item.subtitle1}</p>
                                        </div>
                                        <div className="mobile-number-sec">
                                            <h3>{item.number2}</h3>
                                            <p>{item.subtitle2}</p>
                                        </div>
                                    </div>
                                    <p dangerouslySetInnerHTML={{ __html: item?.description || '' }} />
                                </div>

                                {index % 2 !== 0 && (
                                    <div className="mobile-left-sec">
                                        <img src={item.image} alt="" />
                                    </div>
                                )}
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default HealthAndWellness;