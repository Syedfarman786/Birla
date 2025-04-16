"use client";
import React, { useEffect, useRef, useState } from "react";
import "animate.css";
import { Features } from "@/services/types/homePageTypes";

interface IPropsHomeInfo {
    homeInfoGrid ?: { features: Features[], status: number },
}

const InfoGrid = ({homeInfoGrid} : IPropsHomeInfo) => {
    const [visibleItems, setVisibleItems] = useState<string[]>([]);
    const refs = useRef<HTMLDivElement[]>([]);

    // console.log(homeInfoGrid?.features, "--------homeInfoGrid");

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const index = entry.target.getAttribute("data-index");

                    if (entry.isIntersecting && entry.intersectionRatio >= 0.5 && index) {
                        setVisibleItems((prev) => [...new Set([...prev, index])]);
                        console.log(`Element ${index} entered the viewport!`);
                    } else {
                        console.log(`Element ${index} is not visible.`);
                    }
                });
            },
            {
                threshold: 0.5,
            }
        );

        refs.current.forEach((ref) => {
            if (ref) observer.observe(ref);
        });

        return () => {
            refs.current.forEach((ref) => {
                if (ref) observer.unobserve(ref);
            });
        };
    }, []);

    const data = [
        {
            imgSrc: "/img/state1.png",
            text: {
                main: "Over 7 decades of trust",
                sub: "in home & building <br /> solutions industry",
            },
        },
        {
            imgSrc: "/img/state2.png",
            text: {
                main: "21K+ <br /> Retail Touchpoints",
                sub: "",
            },
        },
        {
            imgSrc: "/img/state3.png",
            text: {
                main: "32 State-of-the-art",
                sub: "manufacturing facilities <br /> (India, Germany, and Austria)",
            },
        },
        {
            imgSrc: "/img/state4.png",
            text: {
                main: "Presence in <br /> 80+ countries",
                sub: "",
            },
        },
    ]

    if (!homeInfoGrid?.status) return null; 

    return (
        <section className="state-sec-main InfoGridSec">
            <div className="container_">
                <div className="state-sec-inner">
                    {homeInfoGrid?.features?.map((item, index) => (
                        <div
                            key={index}
                            data-index={index.toString()}
                            ref={(el) => {
                                refs.current[index] = el!;
                            }}
                            // className={`animate__animated ${visibleItems.includes(index.toString())
                            //     ? index % 2 === 0
                            //         ? "animate__fadeInUp"
                            //         : "animate__fadeInUp"
                            //     : ""
                            //     } animate__delay-0.5s animate__slower`}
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
