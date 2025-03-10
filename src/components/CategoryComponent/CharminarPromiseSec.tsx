"use-client";
import { CategoryPromise } from "@/services/types/categoryPageType";
import React from "react";

interface IPropsPromiseData{
    promiseData ?: CategoryPromise
}

const CharminarPromiseSec = ({promiseData} : IPropsPromiseData) =>{

    // console.log(promiseData, "-------promiseData")
    const status = parseInt(promiseData?.status || "");
    if (!status || promiseData?.video === "") return null;
    return(
        <section className="customer-sec-main charminar-promise-sec">
            <div className="container_">
                <div className="charminar-content-sec">
                    <h2 className="main-heading">{promiseData?.heading}</h2>
                    <p>{promiseData?.description}</p>
                </div>
                <div className="customer-sec-inner customer-slider">
                    <div className="customer-left-sec">
                        <iframe width="100%" height="315" src={promiseData?.video} 
                            frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        ></iframe>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default CharminarPromiseSec;