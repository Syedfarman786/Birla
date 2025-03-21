import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FinancialInfo } from "@/services/types/investorPageType";

interface IPropsFinancial {
    financialData?: FinancialInfo
}

const InvestorPageTabSec = ({ financialData }: IPropsFinancial) => {

    const tabs = [
        { id: 'tab1', label: financialData?.consolidated.heading },
        { id: 'tab2', label: financialData?.standalone.heading },
    ];

    const [activeTab, setActivetab] = useState(0);
    const [selectedTab, setSelectedTab] = useState(tabs[0]);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const [isMobile, setIsMobile] = useState(false);

    const sliderRef = useRef<Slider>(null);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    useEffect(() => {
        if (financialData) {
            setSelectedTab(tabs[0]);
        }
    }, [financialData]);

    // console.log(financialData, "------------financial")

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const handleTabSelect = (tab: any, index: any) => {
        setSelectedTab(tab);
        setIsDropdownOpen(false);
        setActivetab(index);
        console.log(index);
    };

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth <= 768);
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        // Uninitialize the slider when the active tab changes
        if (sliderRef.current) {
            sliderRef.current.slickGoTo(0); // Reset to the first slide
        }
    }, [activeTab]);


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

    if (!financialData?.status) return null;

    return (
        <>
            <section className="componay-profile-sec company-sec-for-desktop AboutUsPageMainProfileSec InvestorPageTabSec" style={{ margin: "5% 0 0" }}>
                <div className="container_">
                    <h3>{financialData?.heading}</h3>
                    <div className="company-tab-heading">
                        <Link href="javascript:void(0)" className={`tab-icon-for-slides ${activeTab == 0 ? 'active' : ''}`} onClick={() => setActivetab(0)}>{financialData.standalone.status === 1 && financialData?.standalone.heading}</Link>
                        <Link href="javascript:void(0)" className={`${activeTab == 1 ? 'active' : ''}`} onClick={() => setActivetab(1)}>{financialData.consolidated.status === 1 && financialData?.consolidated.heading}</Link>
                    </div>
                    {/* <div className="company-tab-heading for-mobile">
                        <Link href="javascript:void(0)" className="active tab-icon-for-slides" onClick={toggleDropdown}>
                            {selectedTab.label} <i className={`fa-solid fa-chevron-${isDropdownOpen ? 'up' : 'down'} mobile-dropdown-for-tab`}></i>
                        </Link>
                        {isDropdownOpen && (
                            <div className="tab-heading-slides">
                                <div className="tab-heading-slides-inner">
                                    {tabs.map((tab, originalIndex) =>
                                        tab.id !== selectedTab.id && (
                                            <Link key={tab.id} href="javascript:void(0)" onClick={() => handleTabSelect(tab, originalIndex)}>
                                                {tab.label} <i className="fa-solid fa-chevron-down mobile-dropdown-for-tab"></i>
                                            </Link>
                                        )
                                    )}
                                </div>
                            </div>
                        )}
                    </div> */}
                </div>
                <div className="company-tab-content-sec container_" key={activeTab}>
                    <div className="company-content-slides !border-none" style={{ background: "none", padding: 0 }}>
                        <div className={`company-content-slides-main LeaderShip ${activeTab == 0 ? 'active' : ''}`} id="tab1">
                            {isMobile && financialData.standalone.status === 1 ? (
                                <div className="financial-card-sec mt-5">
                                    <div className="grid grid-cols-2 gap-8">
                                        {/* <Slider ref={sliderRef} {...settings}> */}
                                        {financialData?.standalone.data.map((item, index) => {
                                            return (
                                                <div className="financial-card transition-colors duration-300 ease-in-out" key={index} onMouseEnter={() => setHoveredIndex(index)}
                                                    onMouseLeave={() => setHoveredIndex(null)}>
                                                    <img className="w-[50%] h-[50%] object-contain" src={hoveredIndex === index ? item.hoverImage : item.image} />
                                                    <h2 className="text-xl mt-4">
                                                        {item.title}
                                                    </h2>
                                                    <p>
                                                        {item.description}
                                                    </p>
                                                </div>
                                            )
                                        })}
                                        {/* </Slider> */}
                                    </div>
                                </div>
                            ) : (
                                <>
                                    {financialData.standalone.status === 1 && (
                                        <div className="financial-card-sec grid lg:grid-cols-4 grid-cols-2 gap-[30px]">
                                            {financialData?.standalone.data.map((item, index) => {
                                                return (
                                                    <div className="financial-card transition-colors duration-300 ease-in-out" key={index} onMouseEnter={() => setHoveredIndex(index)}
                                                        onMouseLeave={() => setHoveredIndex(null)}>
                                                        <img src={hoveredIndex === index ? item.hoverImage : item.image} className="mx-auto" alt={item.title} />
                                                        <h2 className="text-center">
                                                            {item.title}
                                                        </h2>
                                                        <p className="text-center">
                                                            {item.description}
                                                        </p>
                                                    </div>
                                                )
                                            })}
                                        </div>
                                    )}
                                </>
                            )}
                        </div>
                    </div>
                    <div className={`company-content-slides-main second-tab-mobile-main ${activeTab == 1 ? 'active' : ''}`} id="tab2">
                    {isMobile && financialData.consolidated.status === 1 ? (
                                <div className="financial-card-sec mt-5">
                                    <div className="grid grid-cols-2 gap-8">
                                        {/* <Slider ref={sliderRef} {...settings}> */}
                                        {financialData?.consolidated.data.map((item, index) => {
                                            return (
                                                <div className="financial-card transition-colors duration-300 ease-in-out" key={index} onMouseEnter={() => setHoveredIndex(index)}
                                                    onMouseLeave={() => setHoveredIndex(null)}>
                                                    <img className="w-[50%] h-[50%] object-contain" src={hoveredIndex === index ? item.hoverImage : item.image} />
                                                    <h2 className="text-xl mt-4">
                                                        {item.title}
                                                    </h2>
                                                    <p>
                                                        {item.description}
                                                    </p>
                                                </div>
                                            )
                                        })}
                                        {/* </Slider> */}
                                    </div>
                                </div>
                            ) : (
                                <>
                                    {financialData.consolidated.status === 1 && (
                                        <div className="financial-card-sec grid lg:grid-cols-4 grid-cols-2 gap-[30px]">
                                            {financialData?.consolidated.data.map((item, index) => {
                                                return (
                                                    <div className="financial-card transition-colors duration-300 ease-in-out" key={index} onMouseEnter={() => setHoveredIndex(index)}
                                                        onMouseLeave={() => setHoveredIndex(null)}>
                                                        <img src={hoveredIndex === index ? item.hoverImage : item.image} className="mx-auto" alt={item.title} />
                                                        <h2 className="text-center">
                                                            {item.title}
                                                        </h2>
                                                        <p className="text-center">
                                                            {item.description}
                                                        </p>
                                                    </div>
                                                )
                                            })}
                                        </div>
                                    )}
                                </>
                            )}
                        {/* {financialData.consolidated.status === 1 && (
                            <div className="financial-card-sec">
                                {financialData?.consolidated.data.map((item, index) => {
                                    return (
                                        <div className="financial-card" key={index} onMouseEnter={() => setHoveredIndex(index)} onMouseLeave={() => setHoveredIndex(null)}>
                                            <img src={hoveredIndex === index ? item.hoverImage : item.image} alt={item.title} />
                                            <h2>
                                                {item.title}
                                            </h2>
                                            <p>
                                                {item.description}
                                            </p>
                                        </div>
                                    )
                                })}
                            </div>
                        )} */}
                    </div>
                </div>
            </section >
        </>
    );
};

export default InvestorPageTabSec;