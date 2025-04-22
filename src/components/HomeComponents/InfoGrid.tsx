"use client";
import React from "react";
import "animate.css";
import { Features } from "@/services/types/homePageTypes";

interface IPropsHomeInfo {
    homeInfoGrid ?: { features: Features[], status: number },
}

const InfoGrid = ({homeInfoGrid} : IPropsHomeInfo) => {

    if (!homeInfoGrid?.status) return null; 

    return (
        <section className="state-sec-main InfoGridSec">
            <div className="container_">
                <div className="state-sec-inner">
                    {homeInfoGrid?.features?.map((item, index) => (
                        <div
                            key={index}
                            data-index={index.toString()}
                        >
                            <img src={item.image} alt="" className="mx-auto" />
                            <div>
                                <span className="text-[--red-color] text-lg font-[--AvenirLTStd-Heavy]" dangerouslySetInnerHTML={{ __html: item.title }} />
                                <br />
                                <p dangerouslySetInnerHTML={{ __html: item.description }} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default InfoGrid;