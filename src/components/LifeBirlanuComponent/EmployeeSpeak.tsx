"use client";
import React, { useState, useRef, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { LifeEmployees } from "@/services/types/lifeBirlaNuPageType";
import Link from "next/link";
import HomeCustomerSection from "../HomeComponents/HomeCustomerSection";

interface IPropsEmployeeSpeak {
    lifeEmployee?: LifeEmployees
}

const EmployeeSpeak = ({ lifeEmployee }: IPropsEmployeeSpeak) => {

    // console.log(lifeEmployee, "---------lifeEmployee");

    // Create a ref for the slider
    const sliderRef = useRef<Slider>(null);
    const sliderMobileRef = useRef<Slider>(null);
    const [isMobile, setIsMobile] = useState<boolean>(false);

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
            <div className="Newsroom-sec NewsRoomNav" onClick={onClick}>
                <div className="home-banner-slider-nav">
                    <div className="slider-left-btn">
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
                </div>
            </div>
        )
    };
    function NextArrow({ onClick }: { onClick: () => void }) {
        return (
            <div className="Newsroom-sec NewsRoomNav" onClick={onClick}>
                <div className="home-banner-slider-nav">
                    <div className="slider-right-btn">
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
                </div>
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
        autoplay: true,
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
            },
            {
                breakpoint: 767,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                }
            }
        ],
    };

    function PrevArrowMobile({ onClick }: { onClick: () => void }) {
        return (
            <div className="Newsroom-sec NewsRoomNav" onClick={onClick}>
                <div className="home-banner-slider-nav">
                    <div className="slider-left-btn">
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
                </div>
            </div>
        )
    };
    function NextArrowMobile({ onClick }: { onClick: () => void }) {
        return (
            <div className="Newsroom-sec NewsRoomNav" onClick={onClick}>
                <div className="home-banner-slider-nav">
                    <div className="slider-right-btn">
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
                </div>
            </div>
        )
    };

    const settingsMobile = {
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: true,
        dots: false,
        speed: 300,
        infinite: true,
        autoplaySpeed: 5000,
        autoplay: true,
        centerMode: true,
        centerPadding: '0px',
        prevArrow: <PrevArrowMobile onClick={() => { }} />,
        nextArrow: <NextArrowMobile onClick={() => { }} />,
        responsive: [
            {
                breakpoint: 991,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 767,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                }
            }
        ],
    };

    const status = parseInt(lifeEmployee?.status || "");
    if (!status) return null;

    return (
        <>
            <HomeCustomerSection testimonialData={lifeEmployee?.testimonials} testimonialDataStatus={lifeEmployee?.status} type={true} />
            <section className="about-page-center-mode-slider-sec HomeProjectSec AboutWhoWeAreSec mb-[70px] EmployeeSpeak">
                <div className="our-solution-sec !p-0">
                    <div className="container_">
                        <h2 className="main-heading">{lifeEmployee?.heading}</h2>
                        {isMobile ? (
                            <Slider ref={sliderMobileRef} {...settingsMobile}>
                                {lifeEmployee?.employees.map((item, index) => {
                                    return (
                                        <div className="our-solution-card" key={index}>
                                            {/* <img src={item.video} /> */}
                                            <iframe width="100%" height="315" src={item?.video}
                                                frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            ></iframe>
                                        </div>
                                    )
                                })}
                            </Slider>
                        ) : (
                            <div>
                                <Slider ref={sliderRef} {...settings} className="solution-slider-mode-slider center-slider about-page-award-slider">
                                    {lifeEmployee?.employees.map((item, index) => {
                                        return (
                                            <div className="our-solution-card" key={index}>
                                                {/* <img src={item.video} /> */}
                                                <iframe width="100%" height="315" src={item?.video}
                                                    frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                ></iframe>
                                            </div>
                                        )
                                    })}
                                </Slider>
                            </div>
                        )}
                    </div>
                </div>
                <div className="container_ flex mb-10 items-center justify-center">
                    <Link href={lifeEmployee?.buttonLink || ""}>
                        <button className="bg-[var(--red-color)] px-6 py-2 text-white font-bold mt-4 border-[1px] border-[var(--red-color)] transition-all duration-500 ease-linear hover:bg-white hover:border-[var(--red-color)] hover:text-[var(--red-color)]">
                            {lifeEmployee?.buttonName}
                        </button>
                    </Link>
                </div>
            </section>
        </>
    );

}

export default EmployeeSpeak;