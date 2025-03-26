"use client";
import { CategoryAdvantage } from "@/services/types/categoryPageType";
import React from "react";

interface IPropsAdvantageData {
    advantageData?: CategoryAdvantage
}

const CharminarAdvantageSec = ({ advantageData }: IPropsAdvantageData) => {

    // console.log(advantageData, "----------advantageData");
    const status = parseInt(advantageData?.status || "", 10);
    if (!status) return null;

    return (
        <section className="state-sec-inner advantage-sec lg:mb-[10%] mb-[10%] lg:mt-10 mt-20">
            <div className="container_">
                <h2 className="main-heading mb-[4%]">{advantageData?.heading}</h2>
                <div className="state-sec-inner grid lg:!grid-cols-2 xs:grid-cols-1 xs:items-center lg:!mx-20 lg:mb-[18%] mb-[8%]">
                    {advantageData?.advantages.map((item, index) => {
                        return (
                            <div key={index}>
                                <img src={item.image} className="w-[80px] h-[75px]" />
                                <div>
                                    <span>{item.title}</span>
                                    <p>
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default CharminarAdvantageSec;