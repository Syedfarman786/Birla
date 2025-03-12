"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useInView } from "react-intersection-observer";
import { About } from "@/services/types/homePageTypes";

interface IPropsHomeMake {
    homeMakeData?: About
}

const tabs = [
    { id: 'tab1', label: 'Leadership messages' },
    { id: 'tab2', label: 'Mission, Vision, Values' },
    { id: 'tab3', label: 'Our Journey' },
    { id: 'tab4', label: 'Management Team' },
    { id: 'tab5', label: 'Quality Commitment' }
];

const CompanyProfile = ({ homeMakeData }: IPropsHomeMake) => {
    const [activeTab, setActivetab] = useState(0);
    const [selectedTab, setSelectedTab] = useState(tabs[0]);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isMobile, setIsMobile] = useState<boolean>(false);
    const mainSliderRef = useRef<Slider>(null);
    const thumbnailSliderRef = useRef<Slider>(null);
    const [mainSlider, setMainSlider] = useState<Slider>();
    const [thumbnailSlider, setThumbnailSlider] = useState<Slider>();
    const [activeSlide, setActiveSlide] = useState(0);

    // console.log(homeMakeData, "-------data")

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
        setSelectedTab(tab);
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
    const settings = {
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        dots: false,
        speed: 300,
        infinite: true,
        autoplaySpeed: 5000,
        autoplay: true,
        prevArrow: <PrevArrow onClick={() => { }} />,
        nextArrow: <NextArrow onClick={() => { }} />
    };


    const { ref, inView } = useInView({
        threshold: 0.2,
        triggerOnce: true,
    });

    if (!homeMakeData?.status) return null;

    return (
        <>
            <section className="componay-profile-sec company-sec-for-desktop AboutUsPageMainProfileSec HomeMakeSec">
                <div className="container_">
                    <div className="MakeSecTopContent">
                        <h3 className={`for-desktops`}>{homeMakeData?.heading}</h3>
                        {/* <p>{homeMakeData?.sectionDescription}</p> */}
                        <div className="what-makes-us-description" dangerouslySetInnerHTML={{ __html: homeMakeData?.sectionDescription }} />
                        <div className="make-top-img-sec">
                            <img src={homeMakeData?.awardImage1} alt="" />
                            <img src={homeMakeData?.awardImage2} alt="" />
                            <img src={homeMakeData?.awardImage3} alt="" />
                        </div>
                    </div>
                </div>
                <div className="company-tab-heading for-desktop">
                    {homeMakeData?.sections.map((item, index) => {
                        const isMiddleTab = index === Math.floor(homeMakeData.sections.length / 2);
                        return (
                            <Link key={index} href={"javascript:void(0)"} className={`tab-icon-for-slides ${activeTab == index ? 'active' : ''} ${isMiddleTab ? 'border-l-2 border-r-2 border-black' : ''}`} onClick={() => setActivetab(index)}>{item.name}</Link>
                        )
                    })}
                    {/* <Link href="javascript:void(0)" className={`tab-icon-for-slides ${activeTab == 0 ? 'active' : ''}`} onClick={() => setActivetab(0)}>Innovation</Link>
                    <Link href="javascript:void(0)" className={`${activeTab == 1 ? 'active' : ''}`} onClick={() => setActivetab(1)}>Sustainability</Link>
                    <Link href="javascript:void(0)" className={`${activeTab == 2 ? 'active' : ''}`} onClick={() => setActivetab(2)}>People@BirlaNu</Link> */}
                </div>
                <div className="company-tab-heading for-mobile">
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
                </div>
                <div className="company-tab-content-sec">
                    <div className="company-content-slides container_">
                        {/* <div className={`company-content-slides-main LeaderShip ${activeTab == 0 ? 'active' : ''}`} id="tab1">
                            {isMobile ? (
                                <div className="web-content-sec">
                                    <h3 className="for-mobile">Innovation</h3>
                                    <div className="webImg">
                                        <Slider {...settings}>
                                            <img src="img/web-img.png" alt="" />
                                            <img src="img/web-img.png" alt="" />
                                            <img src="img/web-img.png" alt="" />
                                        </Slider>
                                    </div>
                                    <div className="webContent">
                                        <p>With robust R&D facilities in India and Germany, 32 state-of-the-art manufacturing plants across India, Germany, and Austria, and a global distribution network reaching over 80 countries, we ensure our solutions are accessible, high-quality, and future proof. Whether in homes, commercial buildings, or infrastructure projects, our products are designed to bring spaces to life in ways that inspire and endure.</p>
                                        <h6>Recent Developments</h6>
                                        <div className="seventeen-sec">
                                            <h2>17 <span>Patents Granted</span></h2>
                                            <h2>8 <span>PCT Application Granted</span></h2>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="web-content-sec">
                                    <div className="webContent">
                                        <p>With robust R&D facilities in India and Germany, 32 state-of-the-art manufacturing plants across India, Germany, and Austria, and a global distribution network reaching over 80 countries, we ensure our solutions are accessible, high-quality, and future proof. Whether in homes, commercial buildings, or infrastructure projects, our products are designed to bring spaces to life in ways that inspire and endure.</p>
                                        <h6>Recent Developments</h6>
                                        <div className="seventeen-sec">
                                            <h2>17 <span>Patents Granted</span></h2>
                                            <h2>8 <span>PCT Application Granted</span></h2>
                                        </div>
                                    </div>
                                    <div className="webImg">
                                        <img src="img/web-img.png" alt="" />
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className={`company-content-slides-main second-tab-mobile-main ${activeTab == 1 ? 'active' : ''}`} id="tab2">
                        {isMobile ? (
                                <div className="web-content-sec">
                                    <h3 className="for-mobile">Innovation</h3>
                                    <div className="webImg">
                                        <Slider {...settings}>
                                            <img src="img/web-img.png" alt="" />
                                            <img src="img/web-img.png" alt="" />
                                            <img src="img/web-img.png" alt="" />
                                        </Slider>
                                    </div>
                                    <div className="webContent">
                                        <p>With robust R&D facilities in India and Germany, 32 state-of-the-art manufacturing plants across India, Germany, and Austria, and a global distribution network reaching over 80 countries, we ensure our solutions are accessible, high-quality, and future proof. Whether in homes, commercial buildings, or infrastructure projects, our products are designed to bring spaces to life in ways that inspire and endure.</p>
                                        <h6>Recent Developments</h6>
                                        <div className="seventeen-sec">
                                            <h2>17 <span>Patents Granted</span></h2>
                                            <h2>8 <span>PCT Application Granted</span></h2>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="web-content-sec">
                                    <div className="webContent">
                                        <p>With robust R&D facilities in India and Germany, 32 state-of-the-art manufacturing plants across India, Germany, and Austria, and a global distribution network reaching over 80 countries, we ensure our solutions are accessible, high-quality, and future proof. Whether in homes, commercial buildings, or infrastructure projects, our products are designed to bring spaces to life in ways that inspire and endure.</p>
                                        <h6>Recent Developments</h6>
                                        <div className="seventeen-sec">
                                            <h2>17 <span>Patents Granted</span></h2>
                                            <h2>8 <span>PCT Application Granted</span></h2>
                                        </div>
                                    </div>
                                    <div className="webImg">
                                        <img src="img/web-img.png" alt="" />
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className={`company-content-slides-main ${activeTab == 2 ? 'active' : ''}`} id="tab3">
                        {isMobile ? (
                                <div className="web-content-sec">
                                    <h3 className="for-mobile">Innovation</h3>
                                    <div className="webImg">
                                        <Slider {...settings}>
                                            <img src="img/web-img.png" alt="" />
                                            <img src="img/web-img.png" alt="" />
                                            <img src="img/web-img.png" alt="" />
                                        </Slider>
                                    </div>
                                    <div className="webContent">
                                        <p>With robust R&D facilities in India and Germany, 32 state-of-the-art manufacturing plants across India, Germany, and Austria, and a global distribution network reaching over 80 countries, we ensure our solutions are accessible, high-quality, and future proof. Whether in homes, commercial buildings, or infrastructure projects, our products are designed to bring spaces to life in ways that inspire and endure.</p>
                                        <h6>Recent Developments</h6>
                                        <div className="seventeen-sec">
                                            <h2>17 <span>Patents Granted</span></h2>
                                            <h2>8 <span>PCT Application Granted</span></h2>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="web-content-sec">
                                    <div className="webContent">
                                        <p>With robust R&D facilities in India and Germany, 32 state-of-the-art manufacturing plants across India, Germany, and Austria, and a global distribution network reaching over 80 countries, we ensure our solutions are accessible, high-quality, and future proof. Whether in homes, commercial buildings, or infrastructure projects, our products are designed to bring spaces to life in ways that inspire and endure.</p>
                                        <h6>Recent Developments</h6>
                                        <div className="seventeen-sec">
                                            <h2>17 <span>Patents Granted</span></h2>
                                            <h2>8 <span>PCT Application Granted</span></h2>
                                        </div>
                                    </div>
                                    <div className="webImg">
                                        <img src="img/web-img.png" alt="" />
                                    </div>
                                </div>
                            )}
                        </div> */}

                        {homeMakeData?.sections.map((tab, index) => (
                            <div key={index} className={`company-content-slides-main ${activeTab === index ? 'active' : ''}`} id={`tab${index + 1}`}>
                                {isMobile ? (
                                    <div className="web-content-sec">
                                        <h3 className="for-mobile">{tab.name}</h3>
                                        <div className="webImg">
                                            <Slider {...settings}>
                                                <img src={tab.image} alt={tab.name} />
                                                <img src={tab.image} alt={tab.name} />
                                                <img src={tab.image} alt={tab.name} />
                                            </Slider>
                                        </div>
                                        <div className="webContent">
                                            {/* <p>{tab.description}</p> */}
                                            <p dangerouslySetInnerHTML={{ __html: tab.description }} />
                                            {/* <h6>Recent Developments</h6>
                                            <div className="seventeen-sec">
                                                <h2>17 <span>Patents Granted</span></h2>
                                                <h2>8 <span>PCT Application Granted</span></h2>
                                            </div> */}
                                        </div>
                                    </div>
                                ) : (
                                    // <div className="web-content-sec">
                                    //     <div className="webContent">
                                    //         {/* <p>{tab.description}</p> */}
                                    //         <div className="webContentSub" dangerouslySetInnerHTML={{ __html: tab.description }} />
                                    //         {/* <h6>Recent Developments</h6>
                                    //         <div className="seventeen-sec">
                                    //             <h2>17 <span>Patents Granted</span></h2>
                                    //             <h2>8 <span>PCT Application Granted</span></h2>
                                    //         </div> */}
                                    //     </div>
                                    //     <div className="webImg">
                                    //         <img src={tab.image} alt={tab.name} className="h-full object-cover" />
                                    //     </div>
                                    // </div>
                                    <div className="web-content-sec flex flex-col md:flex-row items-center gap-6">
                                        <div className="webContent flex-1">
                                            <div className="webContentSub" dangerouslySetInnerHTML={{ __html: tab.description }} />
                                        </div>

                                        <div className="webImg w-full h-[80%] flex items-center justify-center overflow-hidden">
                                            <img src={tab.image} alt={tab.name} className="w-full h-full object-cover" />
                                        </div>
                                    </div>

                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}

export default CompanyProfile;