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
        // <section className="state-sec-inner advantage-sec lg:mb-[10%] mb-[10%] lg:mt-10 mt-20">
        //     <div className="container_">
        //         <h2 className="main-heading mb-[4%]">{advantageData?.heading}</h2>
        //         <div className="state-sec-inner grid lg:!grid-cols-2 xs:grid-cols-1 xs:items-center lg:!mx-20 mb-[8%]">
        //             {advantageData?.advantages.map((item, index) => {
        //                 return (
        //                     <div key={index}>
        //                         <img src={item.image} className="w-[80px] h-[75px]" />
        //                         <div>
        //                             <span>{item.title}</span>
        //                             <p>
        //                                 {item.description}
        //                             </p>
        //                         </div>
        //                     </div>
        //                 )
        //             })}
        //         </div>
        //     </div>
        // </section>
        <section className="state-sec-inner advantage-sec lg:mb-[10%] mb-[10%] lg:mt-20 mt-20">
            <div className="container_ max-w-screen-xl mx-auto px-4">
                <h2 className="main-heading text-center mb-10 lg:mb-12">{advantageData?.heading}</h2>

                <div className="grid lg:grid-cols-2 md:grid-cols-2 xs:grid-cols-1 xs:items-center lg:mx-20 gap-8 lg:gap-16">
                    {advantageData?.advantages.map((item, index) => (
                        <div key={index} className="flex items-start gap-6">
                            <img src={item.image} alt={item.title} className="w-20 h-20 object-contain" />
                            <div>
                                <span className="text-[22px] text-[--icon-heading-color]" style={{ fontFamily: 'var(--AvenirLTStd-Heavy)' }}>{item.title}</span>
                                <p>{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default CharminarAdvantageSec;