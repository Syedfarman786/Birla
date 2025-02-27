import React, { useEffect, useRef, useState } from "react";
import "animate.css";
import { Value } from "@/services/types/aboutPageTypes";

interface IpropsAboutPurposeSec{
    aboutPurposeSec ?: Value
}

const Innovation = ({aboutPurposeSec} : IpropsAboutPurposeSec) => {

    console.log(aboutPurposeSec,"-------------about")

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
                                    <h6>
                                        <img src={aboutPurposeSec?.vision.image} alt="" />
                                        {aboutPurposeSec?.vision.heading}
                                    </h6>
                                    <div dangerouslySetInnerHTML={{__html : aboutPurposeSec?.vision.description || ""}}></div>
                                </div>
                                <div ref={ref}
                                    className={`mission-sec mission-left ${isVisible ? "animate__animated animate__fadeInLeftBig animate__delay-0.5s" : ""}
                                `}>
                                    <h6>
                                        <img src={aboutPurposeSec?.value.image} alt="" />
                                        {aboutPurposeSec?.value.heading}
                                    </h6>
                                    <div>
                                        <ul dangerouslySetInnerHTML={{__html : aboutPurposeSec?.value.description || ""}}>
                                            {/* <li> */}
                                                {/* <svg id="noun-arrow-3134195" xmlns="http://www.w3.org/2000/svg" width="7.68" height="14.53" viewBox="0 0 7.68 14.53">
                                                    <path id="Path_1" data-name="Path 1" d="M23.653,14.341a.412.412,0,0,0,.29.122.4.4,0,0,0,.29-.122l6.848-6.848a.408.408,0,0,0,0-.581L24.234.063a.411.411,0,1,0-.581.581L30.211,7.2,23.653,13.76a.409.409,0,0,0,0,.581Z" transform="translate(-23.523 0.067)" fill="#484848" />
                                                </svg> */}
                                                {/* {aboutPurposeSec?.mission.description} */}
                                            {/* </li> */}
                                            {/* <li>
                                                <svg id="noun-arrow-3134195" xmlns="http://www.w3.org/2000/svg" width="7.68" height="14.53" viewBox="0 0 7.68 14.53">
                                                    <path id="Path_1" data-name="Path 1" d="M23.653,14.341a.412.412,0,0,0,.29.122.4.4,0,0,0,.29-.122l6.848-6.848a.408.408,0,0,0,0-.581L24.234.063a.411.411,0,1,0-.581.581L30.211,7.2,23.653,13.76a.409.409,0,0,0,0,.581Z" transform="translate(-23.523 0.067)" fill="#484848" />
                                                </svg>
                                                To build a strong corporate brand present across all continents.
                                            </li>
                                            <li>
                                                <svg id="noun-arrow-3134195" xmlns="http://www.w3.org/2000/svg" width="7.68" height="14.53" viewBox="0 0 7.68 14.53">
                                                    <path id="Path_1" data-name="Path 1" d="M23.653,14.341a.412.412,0,0,0,.29.122.4.4,0,0,0,.29-.122l6.848-6.848a.408.408,0,0,0,0-.581L24.234.063a.411.411,0,1,0-.581.581L30.211,7.2,23.653,13.76a.409.409,0,0,0,0,.581Z" transform="translate(-23.523 0.067)" fill="#484848" />
                                                </svg>
                                                To digitalize processes, end-to-end, for business excellence.
                                            </li>
                                            <li>
                                                <svg id="noun-arrow-3134195" xmlns="http://www.w3.org/2000/svg" width="7.68" height="14.53" viewBox="0 0 7.68 14.53">
                                                    <path id="Path_1" data-name="Path 1" d="M23.653,14.341a.412.412,0,0,0,.29.122.4.4,0,0,0,.29-.122l6.848-6.848a.408.408,0,0,0,0-.581L24.234.063a.411.411,0,1,0-.581.581L30.211,7.2,23.653,13.76a.409.409,0,0,0,0,.581Z" transform="translate(-23.523 0.067)" fill="#484848" />
                                                </svg>
                                                To be a diverse workplace that is a preferred employer.
                                            </li>
                                            <p>BirlaNu continuing to meet our highest standards of quality, corporate social responsibility, safety, health and environment.</p> */}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div ref={ref}
                            className={`values-sec for-desktop ${isVisible ? "animate__animated animate__fadeInRightBig animate__delay-0.5s" : ""}
                        `}>
                            <span className="diamond-icon">
                                <img src={aboutPurposeSec?.mission.image} alt="" />
                                {aboutPurposeSec?.mission.heading}
                            </span>
                            <div className="values-sec-inner">
                                <div className="values-sec-cards" dangerouslySetInnerHTML={{__html : aboutPurposeSec?.mission.description || ""}}>
                                    {/* <h6>Accountability</h6> */}
                                    {/* <p>{aboutPurposeSec?.value.description}</p> */}
                                </div>
                                {/* <div className="values-sec-cards">
                                    <h6>Innovation</h6>
                                    <p>Embed innovation in <br />
                                        organizational processes <br />
                                        at all levels</p>
                                </div>
                                <div className="values-sec-cards">
                                    <h6>Integrity</h6>
                                    <p>Being ethical and <br />
                                        honest in our behavior</p>
                                </div>
                                <div className="values-sec-cards">
                                    <h6>Respect</h6>
                                    <p>Care and respect for <br />
                                        all stakeholders</p>
                                </div>
                                <div className="values-sec-cards">
                                    <h6>Excellence</h6>
                                    <p>Strive to achieve highest <br />
                                        standards of performance</p>
                                </div>
                                <div className="values-sec-cards">
                                    <h6>Teamwork</h6>
                                    <p>Together we build <br />
                                        the success of ONE BirlaNu</p>
                                </div> */}
                            </div>
                        </div>
                        <div className="values-sec for-mobile">
                            <span className="diamond-icon">
                                <img src={aboutPurposeSec?.value.image} alt="" />
                                {aboutPurposeSec?.value.heading}
                            </span>
                            <div className="values-sec-inner value-sec-mobile-slider">
                                <div className="values-sec-cards">
                                    <ul  dangerouslySetInnerHTML={{__html : aboutPurposeSec?.value.description || ""}} />
                                    {/* <p>{aboutPurposeSec?.value.description}</p> */}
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