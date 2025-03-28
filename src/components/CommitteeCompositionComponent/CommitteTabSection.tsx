import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { CommitteePageData } from "@/services/types/committeeInvestorPageType";

const tabs = [
    { id: 'tab1', label: 'Audit Committee' },
    { id: 'tab2', label: 'Stakeholders Relationship Committee' },
    { id: 'tab3', label: 'Nomination & Remuneration Cum Compensation Committee' },
    { id: 'tab4', label: 'Corporate Social Responsibility Committee' },
    { id: 'tab5', label: 'Risk Management Committee' }
];

interface IPropsCommitteePerson {
    committeePersonData?: CommitteePageData
}

const CommitteTabSection = ({ committeePersonData }: IPropsCommitteePerson) => {
    // console.log(committeePersonData, "=---------committee")
    const [activeTab, setActivetab] = useState(0);
    const [selectedTab, setSelectedTab] = useState(tabs[0]);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isMobile, setIsMobile] = useState<boolean>(false);
    const mainSliderRef = useRef<Slider>(null);
    const thumbnailSliderRef = useRef<Slider>(null);
    const [mainSlider, setMainSlider] = useState<Slider>();
    const [thumbnailSlider, setThumbnailSlider] = useState<Slider>();
    const [activeSlide, setActiveSlide] = useState(0);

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

    const settings1 = {
        slidesToShow: 5,
        slidesToScroll: 1,
        arrows: false,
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
                    slidesToShow: 3,
                    slidesToScroll: 1,
                },
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                }
            }
        ],
    };

    const MainSlidersettings = {
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        dots: false,
        speed: 300,
        infinite: true,
        autoplaySpeed: 5000,
        autoplay: false,
        prevArrow: <PrevArrow onClick={() => { }} />,
        nextArrow: <NextArrow onClick={() => { }} />,
        asNavFor: thumbnailSlider,
    };

    const thumbnailSlidersettings = {
        slidesToShow: 5,
        slidesToScroll: 1,
        arrows: false,
        dots: false,
        speed: 300,
        infinite: true,
        autoplaySpeed: 5000,
        autoplay: false,
        centerMode: true,
        centerPadding: '0px',
        prevArrow: <PrevArrow onClick={() => { }} />,
        nextArrow: <NextArrow onClick={() => { }} />,
        beforeChange: (current: number, next: number) => setActiveSlide(next),
        asNavFor: mainSlider,
        responsive: [
            {
                breakpoint: 991,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                },
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                }
            }
        ],
    };



    return (
        <>
            <section className="componay-profile-sec company-sec-for-desktop AboutUsPageMainProfileSec mt-10">
                <div className="container_">
                    <h3>Company Profile</h3>
                    <div className="company-tab-heading for-desktop">
                        {committeePersonData?.otherDepartment.map((item, index) => {
                            // console.log(item)
                            return (
                                <Link key={index} href="javascript:void(0)" className={`tab-icon-for-slides ${activeTab == index ? 'active' : ''}`} onClick={() => setActivetab(index)}>{item.title}</Link>
                            )
                        })}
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
                </div>
                <div className="company-tab-content-sec">
                    <div className="company-content-slides container_" key={activeTab}>
                        {/* <div className={`company-content-slides-main LeaderShip ${activeTab == 0 ? 'active' : ''}`} id="tab1">
                            {isMobile ? (
                                <Slider {...settings} className="company-content-img-slides company-business-slider">
                                    {committeePersonData?.otherCommittees["audit-committee"].map((item, index) => {
                                        return (
                                            <div className="company-man-left" key={index}>
                                                <img src={item.thumbnail} className="w-full" />
                                                <div className="red-profile-sec">
                                                    <p className="mt-2">{item.designation}</p>
                                                    <h6>{item.name} | {item.position}</h6>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </Slider>
                            ) : (
                                <div className="grid grid-cols-5 gap-4">
                                    {committeePersonData?.otherCommittees["audit-committee"].map((item, index) => {
                                        return (
                                            <div key={index}>
                                                <img src={item.thumbnail} alt="" />
                                                <div className="CommitteProfileContent">
                                                    <p className="font-semibold text-lg">{item.name}</p>
                                                    <p>{item.position}</p>
                                                    <p>{item.designation}</p>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            )}
                        </div>
                        <div className={`company-content-slides-main ${activeTab == 1 ? 'active' : ''}`} id="tab2">
                            {isMobile ? (
                                <Slider {...settings} className="company-content-img-slides company-business-slider">
                                    {committeePersonData?.otherCommittees["stakeholders-relationship-committee"].map((item, index) => {
                                        return (
                                            <div className="company-man-left" key={index}>
                                                <img src={item.thumbnail} className="w-full" />
                                                <div className="red-profile-sec">
                                                    <p className="mt-2">{item.designation}</p>
                                                    <h6>{item.name} | {item.position}</h6>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </Slider>
                            ) : (
                                <div className="grid grid-cols-5 gap-4">
                                    {committeePersonData?.otherCommittees["stakeholders-relationship-committee"].map((item, index) => {
                                        return (
                                            <div key={index}>
                                                <img src={item.thumbnail} alt="" />
                                                <div className="CommitteProfileContent">
                                                    <p className="font-semibold text-lg">{item.name}</p>
                                                    <p>{item.position}</p>
                                                    <p>{item.designation}</p>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            )}
                        </div>
                        <div className={`company-content-slides-main ${activeTab == 2 ? 'active' : ''}`} id="tab3">
                            {isMobile ? (
                                <Slider {...settings} className="company-content-img-slides company-business-slider">
                                    {committeePersonData?.otherCommittees["nomination-remuneration-cum-compensation-committee"].map((item, index) => {
                                        return (
                                            <div className="company-man-left" key={index}>
                                                <img src={item.thumbnail} className="w-full" />
                                                <div className="red-profile-sec">
                                                    <p className="mt-2">{item.designation}</p>
                                                    <h6>{item.name} | {item.position}</h6>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </Slider>
                            ) : (
                                <div className="grid grid-cols-5 gap-4">
                                    {committeePersonData?.otherCommittees["nomination-remuneration-cum-compensation-committee"].map((item, index) => {
                                        return (
                                            <div key={index}>
                                                <img src={item.thumbnail} alt="" />
                                                <div className="CommitteProfileContent">
                                                    <p className="font-semibold text-lg">{item.name}</p>
                                                    <p>{item.position}</p>
                                                    <p>{item.designation}</p>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            )}
                        </div>
                        <div className={`company-content-slides-main ${activeTab == 3 ? 'active' : ''}`} id="tab4">
                            {isMobile ? (
                                <Slider {...settings} className="company-content-img-slides company-business-slider">

                                    {committeePersonData?.otherCommittees["corporate-social-responsibility-committee"].map((item, index) => {
                                        return (
                                            <div className="company-man-left" key={index}>
                                                <img src={item.thumbnail} className="w-full" />
                                                <div className="red-profile-sec">
                                                    <p className="mt-2">{item.designation}</p>
                                                    <h6>{item.name} | {item.position}</h6>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </Slider>
                            ) : (
                                <div className="grid grid-cols-5 gap-4">
                                    {committeePersonData?.otherCommittees["corporate-social-responsibility-committee"].map((item, index) => {
                                        return (
                                            <div key={index}>
                                                <img src={item.thumbnail} alt="" />
                                                <div className="CommitteProfileContent">
                                                    <p className="font-semibold text-lg">{item.name}</p>
                                                    <p>{item.position}</p>
                                                    <p>{item.designation}</p>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            )}
                        </div>
                        <div className={`company-content-slides-main ${activeTab == 4 ? 'active' : ''}`} id="tab5">
                            {isMobile ? (
                                <Slider {...settings} className="company-content-img-slides company-business-slider">
                                    {committeePersonData?.otherCommittees["risk-management-committee"].map((item, index) => {
                                        return (
                                            <div className="company-man-left" key={index}>
                                                <img src={item.thumbnail} className="w-full" />
                                                <div className="red-profile-sec">
                                                    <p className="mt-2">{item.designation}</p>
                                                    <h6>{item.name} | {item.position}</h6>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </Slider>
                            ) : (
                                <div className="grid grid-cols-5 gap-4">
                                    {committeePersonData?.otherCommittees["risk-management-committee"].map((item, index) => {
                                        return (
                                            <div key={index}>
                                                <img src={item.thumbnail} alt="" />
                                                <div className="CommitteProfileContent">
                                                    <p className="font-semibold text-lg">{item.name}</p>
                                                    <p>{item.position}</p>
                                                    <p>{item.designation}</p>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            )}
                        </div> */}

                        {Object.keys(committeePersonData?.otherCommittees || {}).map((committeeKey, index) => (
                            <div
                                className={`company-content-slides-main ${activeTab === index ? 'active' : ''}`}
                                id={`tab${index}`}
                                key={committeeKey}
                            >
                                {isMobile ? (
                                    <Slider {...settings} className="company-content-img-slides company-business-slider">
                                        {/* @ts-ignore */}
                                        {committeePersonData?.otherCommittees[committeeKey].map((item, idx) => (
                                            <div className="company-man-left" key={idx}>
                                                <img src={item.thumbnail} className="w-full" />
                                                <div className="red-profile-sec">
                                                    <p className="mt-2">{item.designation}</p>
                                                    <h6>{item.name} | {item.position}</h6>
                                                </div>
                                            </div>
                                        ))}
                                    </Slider>
                                ) : (
                                    <div className="grid grid-cols-5 gap-4">
                                        {/* @ts-ignore */}
                                        {committeePersonData?.otherCommittees[committeeKey].map((item, idx) => (
                                            <div key={idx}>
                                                <img src={item.thumbnail} alt="" />
                                                <div className="CommitteProfileContent">
                                                    <p className="font-semibold text-lg">{item.name}</p>
                                                    <p>{item.position}</p>
                                                    <p>{item.designation}</p>
                                                </div>
                                            </div>
                                        ))}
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

export default CommitteTabSection;