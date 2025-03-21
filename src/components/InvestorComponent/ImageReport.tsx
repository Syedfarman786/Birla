import React, { useState, useEffect, useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { InvestorInsights } from "@/services/types/investorPageType";
import Link from "next/link";

interface IPropsReport {
    reportData?: InvestorInsights
}

const ImageReport = ({ reportData }: IPropsReport) => {
    const [isMobile, setIsMobile] = useState(false);

    const sliderRef = useRef<Slider>(null);

    // console.log(reportData, "-----------reportData");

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
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        dots: false,
        speed: 300,
        infinite: true,
        autoplaySpeed: 5000,
        autoplay: true,
        centerMode: false,
        prevArrow: <PrevArrow onClick={() => { }} />,
        nextArrow: <NextArrow onClick={() => { }} />,
    };


    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth <= 768);
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    if (!reportData?.status) return null;

    return (
        <div>
            {isMobile ? (
                <div className="image-report-container container_">
                    {
                        reportData?.insight.map((item, index) => (
                            <div key={index}>
                                <Link href={item.link}>
                                    <img src={item.image} />
                                    <h4>{item.title}</h4>
                                </Link>
                            </div>
                        ))
                    }
                </div>
            ) : (
                <div className="image-report-container container_">
                    {
                        reportData?.insight.map((item, index) => (
                            <div key={index}>
                                <Link href={item.link}>
                                    <img src={item.image} />
                                    <h4>{item.title}</h4>
                                </Link>
                            </div>
                        ))
                    }
                </div>
            )}
        </div>
    );
};

export default ImageReport;