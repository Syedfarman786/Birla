"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { InvestorGovernance } from "@/services/types/investorPageType";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { faChevronUp } from "@fortawesome/free-solid-svg-icons";


const tabs = [
    { id: 'tab1', label: 'Corporate Overview' },
    { id: 'tab2', label: 'Board of Directors & its Committees' },
    { id: 'tab3', label: 'Disclosurs Under Regulatio 46' },
    { id: 'tab4', label: 'Other Disclosures' },
    { id: 'tab5', label: 'Investor Contact' }
];

interface IPropsGovernance {
    governanceData?: InvestorGovernance
}

const CorporateGovernance = ({ governanceData }: IPropsGovernance) => {
    const [activeTab, setActivetab] = useState(0);
    // const [selectedTab, setSelectedTab] = useState(tabs[0]);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isMobile, setIsMobile] = useState<boolean>(false);
    const mainSliderRef = useRef<Slider>(null);
    const thumbnailSliderRef = useRef<Slider>(null);
    const [mainSlider, setMainSlider] = useState<Slider>();
    const [thumbnailSlider, setThumbnailSlider] = useState<Slider>();
    const [activeSlide, setActiveSlide] = useState(0);

    // console.log(governanceData?.data, "-----------governanceData");

    useEffect(() => {
        if (mainSliderRef.current && thumbnailSliderRef.current) {
            setMainSlider(mainSliderRef.current);
            setThumbnailSlider(thumbnailSliderRef.current);
        }
    }, []);

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const handleTabSelect = (tab: any, index: any) => {
        // setSelectedTab(tab);
        setIsDropdownOpen(false);
        setActivetab(index);
        console.log(index);
    };

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const handleResize = () => setIsMobile(window.innerWidth <= 768);

            setIsMobile(window.innerWidth <= 768);

            window.addEventListener('resize', handleResize);
            return () => window.removeEventListener('resize', handleResize);
        }
    }, []);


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

    if (!governanceData?.status) return null;

    return (
        <>
            <section className="componay-profile-sec company-sec-for-desktop AboutUsPageMainProfileSec CorporateGovernance" style={{ padding: "7% 0 6% 0", margin: 0 }}>
                <div className="container_">
                    <h3>{governanceData?.heading}</h3>
                    <div className={`company-tab-heading ${governanceData?.category.length < 3 ? "!justify-start" : "!justify-center"} for-desktop`}>
                        {governanceData?.category.map((item, index) => {
                            return (
                                <Link key={index} href="javascript:void(0)" className={`tab-icon-for-slides ${activeTab == index ? 'active' : ''}`} onClick={() => setActivetab(index)} style={{ fontSize: "var(--font-16px)" }} >{item.title}</Link>
                            )
                        })}
                    </div>
                    <div className="company-tab-heading for-mobile">
                        {/* <Link href="javascript:void(0)" className="active tab-icon-for-slides" onClick={toggleDropdown}>
                            {selectedTab.label} <FontAwesomeIcon icon={isDropdownOpen ? faChevronUp : faChevronDown} />
                        </Link> */}
                        <Link href="javascript:void(0)" className="active tab-icon-for-slides" onClick={toggleDropdown}>
                            {governanceData?.category[activeTab]?.title}
                            <FontAwesomeIcon icon={isDropdownOpen ? faChevronUp : faChevronDown} />
                        </Link>
                        {/* {isDropdownOpen && (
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
                        )} */}

                        {isDropdownOpen && (
                            <div className="tab-heading-slides">
                                <div className="tab-heading-slides-inner">
                                    {governanceData?.category.map((item, index) => (
                                        index !== activeTab && (
                                            <Link key={index} href="javascript:void(0)" onClick={() => handleTabSelect(tabs,index)}>
                                                {item.title}
                                            </Link>
                                        )
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                <div className="container_ company-tab-content-sec max-w-[100%] my-auto mx-[5%]">
                    <div className="company-content-slides !border-none" key={activeTab}>

                        {governanceData?.category.map((category, index) => (
                            <div
                                key={category.id}
                                className={`company-content-slides-main second-tab-mobile-main ${activeTab === index ? "active" : ""
                                    }`}
                                id={`tab${index + 1}`}
                            >
                                <div className="disclosure-container">
                                    {/* @ts-ignore */}
                                    {governanceData?.data[category.title]?.map((item: any, itemIndex: number) => (
                                        <div key={itemIndex} className="flex items-center gap-3">
                                            <Link href={item.link.startsWith("https") ? item.link : `/investor/${item.link}`}
                                                target={item.link.startsWith("https") ? "_blank" : "_self"}
                                                rel={item.link.startsWith("https") ? "noopener noreferrer" : undefined}>
                                                <p style={{ fontFamily: "var(--AvenirLTStd-Heavy)" }}>
                                                    {item.title}
                                                </p>
                                            </Link>
                                            <img src="/arrow.svg" className="w-3" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}

                        {/* <div className={`company-content-slides-main second-tab-mobile-main LeaderShip ${activeTab == 0 ? 'active' : ''}`} id="tab1">
                            <div className="disclosure-container">
                                {governanceData?.data["Corporate Overview"].map((item, index) => (
                                    <div key={index} className="flex items-center gap-2">
                                        <a>
                                            <p style={{ fontFamily: "var(--AvenirLTStd-Heavy)" }}>
                                                {item.title}
                                            </p>
                                        </a>
                                        <img src="/arrow.svg" className="w-3" />
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className={`company-content-slides-main second-tab-mobile-main ${activeTab == 1 ? 'active' : ''}`} id="tab2">
                            <div className="disclosure-container">
                                {governanceData?.data["Board of Directors & its Committees"].map((item, index) => (
                                    <div key={index} className="flex items-center gap-3">
                                        <a>
                                            <p style={{ fontFamily: "var(--AvenirLTStd-Heavy)" }}>
                                                {item.title}
                                            </p>
                                        </a>
                                        <img src="/arrow.svg" className="w-3" />
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className={`company-content-slides-main second-tab-mobile-main ${activeTab == 2 ? 'active' : ''}`} id="tab3">
                            <div className="disclosure-container">
                                {governanceData?.data["Disclosures Under Regulation 46"].map((item, index) => (
                                    <div key={index} className="flex items-center gap-3">
                                        <a>
                                            <p style={{ fontFamily: "var(--AvenirLTStd-Heavy)" }}>
                                                {item.title}
                                            </p>
                                        </a>
                                        <img src="/arrow.svg" className="w-3" />
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className={`company-content-slides-main second-tab-mobile-main ${activeTab == 3 ? 'active' : ''}`} id="tab4">
                            <div className="disclosure-container">
                                {governanceData?.data["Other Disclosures"].map((item, index) => (
                                    <div key={index} className="flex items-center gap-3">
                                        <a>
                                            <p style={{ fontFamily: "var(--AvenirLTStd-Heavy)" }}>
                                                {item.title}
                                            </p>
                                        </a>
                                        <img src="/arrow.svg" className="w-3" />
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className={`company-content-slides-main second-tab-mobile-main ${activeTab == 4 ? 'active' : ''}`} id="tab5">
                            <div className="disclosure-container">
                                {governanceData?.data["Investor Contact"].map((item, index) => (
                                    <div key={index} className="flex items-center gap-3">
                                        <a>
                                            <p style={{ fontFamily: "var(--AvenirLTStd-Heavy)" }}>
                                                {item.title}
                                            </p>
                                        </a>
                                        <img src="/arrow.svg" className="w-3" />
                                    </div>
                                ))}
                            </div>
                        </div> */}
                    </div>
                </div>
            </section >
        </>
    );
}

export default CorporateGovernance;