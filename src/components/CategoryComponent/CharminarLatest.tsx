"use-client";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css"
import { CategoryProjects } from "@/services/types/categoryPageType";

function PrevArrow({ onClick }: { onClick: () => void }) {
    return (
        <div className="slider-left-btn" onClick={onClick}>
            <svg
                id="noun-arrow-3134195"
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="22.703"
                viewBox="0 0 12 22.703"
            >
                <path
                    id="Path_1"
                    data-name="Path 1"
                    d="M35.32,22.445a.644.644,0,0,1-.454.191.622.622,0,0,1-.454-.191l-10.7-10.7a.638.638,0,0,1,0-.907l10.7-10.7a.642.642,0,1,1,.907.907L25.074,11.292,35.32,21.538a.64.64,0,0,1,0,.907Z"
                    transform="translate(-23.523 0.067)"
                    fill="#717171"
                />
            </svg>
        </div>
    )
};

function NextArrow({ onClick }: { onClick: () => void }) {
    return (
        <div className="slider-right-btn" onClick={onClick}>
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="22.703" viewBox="0 0 12 22.703">
                <g id="noun-arrow-3134195" transform="translate(-23.523 0.067)">
                    <path id="Path_1" data-name="Path 1" d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z" transform="translate(0 0)" fill="#717171" />
                </g>
            </svg>
        </div>
    )
};

interface IPropsProjectData {
    projectData?: CategoryProjects
}

const CharminarLatest = ({ projectData }: IPropsProjectData) => {

    // console.log(projectData, "----------projectData");

    const settings = {
        slidesToShow: 3,
        slidestoScroll: 1,
        autoplay: true,
        autoplaySpeed: 2500,
        infinite: true,
        arrows: true,
        prevArrow: <PrevArrow onClick={() => { }} />,
        nextArrow: <NextArrow onClick={() => { }} />,
        responsive: [
            {
                breakpoint: 991,
                settings: {
                    slidesToShow: 2,
                    slidestoScroll: 1,
                }
            },
            {
                breakpoint: 767,
                settings: {
                    slidesToShow: 1,
                    slidestoScroll: 1,
                }
            }
        ]
    }

    const status = parseInt(projectData?.status || "", 10);
    if (!status) return null;

    return (
        <section className="about-page-center-mode-slider-sec charminar-slider-sec latest-project-sec">
            <div className="charminar-slider-sec-main">
                <div className="container_">
                    <h3 className="main-heading">{projectData?.heading}</h3>
                    <div id="solution-slider-mode-slider4">
                        {projectData?.projects && projectData.projects.length > 2 ? (
                            <Slider {...settings}>
                                {projectData?.projects.map((item, index) => {

                                    return (
                                        <div className="our-solution-card" key={index}>
                                            <img src={item.image} />
                                            <div>
                                                <p>{item.title}</p>
                                            </div>
                                        </div>
                                    )
                                })}
                            </Slider>
                        ) : (
                            <div className="grid grid-cols-2 gap-36">
                                {projectData?.projects.map((item, index) => {

                                    return (
                                        <div className="our-solution-card h-[500px]" key={index}>
                                            <img src={item.image} className="w-full h-full object-cover object-center" />
                                            <div>
                                                <p>{item.title}</p>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        )}
                        {/* <Slider {...settings}>
                            {projectData?.projects.map((item, index) => {

                                return (
                                    <div className="our-solution-card" key={index}>
                                        <img src={item.image} />
                                        <div>
                                            <p>{item.title}</p>
                                        </div>
                                    </div>
                                )
                            })} */}
                        {/* <div className="our-solution-card">
                                <img src="img/latest1.png" />
                                <div>
                                    <p>City, State</p>
                                </div>
                            </div>
                            <div className="our-solution-card">
                                <img src="img/latest2.png" />
                                <div>
                                    <p>City, State</p>
                                </div>
                            </div>
                            <div className="our-solution-card">
                                <img src="img/latest3.png" />
                                <div>
                                    <p>City, State</p>
                                </div>
                            </div>
                            <div className="our-solution-card">
                                <img src="img/latest1.png" />
                                <div>
                                    <p>City, State</p>
                                </div>
                            </div>
                            <div className="our-solution-card">
                                <img src="img/latest2.png" />
                                <div>
                                    <p>City, State</p>
                                </div>
                            </div> */}
                        {/* </Slider> */}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default CharminarLatest;