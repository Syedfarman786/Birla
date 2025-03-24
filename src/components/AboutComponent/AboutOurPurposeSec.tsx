import React, { useEffect, useRef, useState } from "react";
import "animate.css";
import { Value } from "@/services/types/aboutPageTypes";

interface IpropsAboutPurposeSec{
    aboutPurposeSec ?: Value
}

const Innovation = ({aboutPurposeSec} : IpropsAboutPurposeSec) => {

    // console.log(aboutPurposeSec,"-------------about")

    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    console.log("Is Intersecting:", entry.isIntersecting);
                    if (entry.isIntersecting) {
                        if (!isVisible) {
                            setIsVisible(true);
                        }

                    }
                });
            },
            {
                threshold: 0.2,
            }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) {
                observer.unobserve(ref.current);
            }
        };
    }, []);

    if(!aboutPurposeSec?.status){
        return null;
    }

    return (
        <>
            <section className="who-we-are-sec innovation-sec OurPurposeSec">
                <div className="container_">
                    <h3 className="main-heading" style={{ textTransform: "capitalize" }}>{aboutPurposeSec?.heading}</h3>
                    <div className="second-tab-mobile">
                        <div className="vision-sec-inner-main">
                            <div className="tab-mission-vision-sec">
                                <div ref={ref}
                                    className={`mission-sec ${isVisible ? "animate__animated animate__fadeInLeftBig animate__delay-0.5s" : ""}
                                `}>
                                    <h5>
                                        <img src={aboutPurposeSec?.vision.image} className="invisible" alt="" />
                                        {aboutPurposeSec?.vision.heading}
                                    </h5>
                                    <div dangerouslySetInnerHTML={{__html : aboutPurposeSec?.vision.description || ""}}></div>
                                </div>
                                <div className="values-sec for-mobile">
                                <span className="diamond-icon">
                                    <img src={aboutPurposeSec?.mission.image} className="invisible" alt="" />
                                    {aboutPurposeSec?.mission.heading}
                                </span>
                                <div className="values-sec-inner value-sec-mobile-slider">
                                    <div className="values-sec-cards">
                                        <ul  dangerouslySetInnerHTML={{__html : aboutPurposeSec?.mission.description || ""}} />
                                    </div>
                                </div>
                            </div>
                                <div ref={ref}
                                    className={`mission-sec mission-left ${isVisible ? "animate__animated animate__fadeInLeftBig animate__delay-0.5s" : ""}
                                `}>
                                    <h5>
                                        <img src={aboutPurposeSec?.value.image} className="invisible" alt="" />
                                        {aboutPurposeSec?.value.heading}
                                    </h5>
                                    <div dangerouslySetInnerHTML={{__html : aboutPurposeSec?.value.description || ""}}>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div ref={ref}
                            className={`values-sec for-desktop ${isVisible ? "animate__animated animate__fadeInRightBig animate__delay-0.5s" : ""}
                        `}>
                            <span className="diamond-icon">
                                <img src={aboutPurposeSec?.mission.image} className="invisible" alt="" />
                                {aboutPurposeSec?.mission.heading}
                            </span>
                            <div className="values-sec-inner">
                                <div className="values-sec-cards" dangerouslySetInnerHTML={{__html : aboutPurposeSec?.mission.description || ""}}>
                                </div>
                            </div>
                        </div>
                        
                    </div>

                </div>
            </section>
        </>
    );
}

export default Innovation;