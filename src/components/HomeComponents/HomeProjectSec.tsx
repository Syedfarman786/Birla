"use client";
import React, { useEffect, useRef, useState, } from "react";
import Slider from "react-slick"; // Import react-slick
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Projects } from "@/services/types/homePageTypes";

interface IPropsHomeProject {
    homeProjectData?: Projects[],
    homeProjectDataStatus?: string
}

const Awards = ({ homeProjectData, homeProjectDataStatus }: IPropsHomeProject) => {

    // Create a ref for the slider
    const [isMobile, setIsMobile] = useState<boolean>(false);
    const sliderRef = useRef<Slider>(null);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const handleResize = () => setIsMobile(window.innerWidth <= 768);

            setIsMobile(window.innerWidth <= 768);

            window.addEventListener('resize', handleResize);
            return () => window.removeEventListener('resize', handleResize);
        }
    }, []);


    // Slider settings    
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
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="12"
                    height="22.703"
                    viewBox="0 0 12 22.703"
                >
                    <g id="noun-arrow-3134195" transform="translate(-23.523 0.067)">
                        <path
                            id="Path_1"
                            data-name="Path 1"
                            d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z"
                            transform="translate(0 0)"
                            fill="#717171"
                        />
                    </g>
                </svg>
            </div>
        )
    };

    const settings = {
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: true,
        dots: false,
        speed: 300,
        infinite: true,
        autoplaySpeed: 5000,
        autoplay: false,
        centerMode: true,
        centerPadding: '0px',
        prevArrow: <PrevArrow onClick={() => { }} />,
        nextArrow: <NextArrow onClick={() => { }} />,
        responsive: [
            {
                breakpoint: 991,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                }
            }
        ],
    };

    if (!homeProjectData?.length) return null;

    // Check status only if it exists
    const status = homeProjectDataStatus ? parseInt(homeProjectDataStatus) : null;

    // If status exists and is falsy (0, NaN, etc.), return null
    if (status !== null && !status) return null;

    return (
        <>
            <section className="about-page-center-mode-slider-sec HomeProjectSec pt-12 pb-12">
                <div className="our-solution-sec">
                    <div className="container_">
                        <h2 className="main-heading mb-5">Projects</h2>
                        {homeProjectData && homeProjectData?.length > 3 ?
                            <>
                                {isMobile ? <Slider ref={sliderRef} {...settings} className="solution-slider-mode-slider center-slider about-page-award-slider">
                                    {homeProjectData?.map((item, index) => {
                                        return (
                                            <div className="our-solution-cards" key={index}>
                                                <img src={item.thumbnail || item.image} />
                                                <div>
                                                    <p>{item.title}</p>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </Slider> :
                                    <Slider ref={sliderRef} {...settings} className="solution-slider-mode-slider center-slider about-page-award-slider">
                                        {/* <> */}
                                        {homeProjectData?.map((item, index) => {
                                            return (
                                                <div className="our-solution-cards" key={index}>
                                                    <img src={item.thumbnail || item.image} />
                                                    <div>
                                                        <p>{item.title}</p>
                                                    </div>
                                                </div>

                                            )
                                        })}
                                        {/* </> */}
                                    </Slider>
                                }
                            </>
                            :

                            <div className="lg:grid lg:grid-cols-3 lg:gap-10">
                                {isMobile ?
                                    <>
                                        {/* <Slider ref={sliderRef} {...settings} className="solution-slider-mode-slider center-slider about-page-award-slider"> */}
                                        {homeProjectData?.map((item, index) => {
                                            return (
                                                <div className="our-solution-cards" key={index}>
                                                    <img src={item.thumbnail || item.image} />
                                                    <div>
                                                        <p>{item.title}</p>
                                                    </div>
                                                </div>
                                            )
                                        })}
                                        {/* </Slider> */}
                                    </>
                                    :
                                    <>
                                        {homeProjectData?.map((item, index) => {
                                            return (
                                                <div className="our-solution-cards p-8" style={{ boxShadow: "-6px 67px 10px -66px #848484" }} key={index}>
                                                    <img src={item.thumbnail || item.image} />
                                                    <div>
                                                        <p className="text-center">{item.title}</p>
                                                    </div>
                                                </div>
                                            )
                                        }
                                        )}
                                    </>

                                }
                            </div>
                        }

                    </div>
                </div>
            </section>
        </>
    );

}

export default Awards;