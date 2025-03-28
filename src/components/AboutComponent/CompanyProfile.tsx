import React, { useState, useRef, useEffect, useMemo } from "react";
import Link from "next/link";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { CompanyProfileData } from "@/services/types/aboutPageTypes";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { faChevronUp } from "@fortawesome/free-solid-svg-icons";


interface IpropsAboutCompanyProfileData {
    aboutCompanyProfileData?: CompanyProfileData
}

const CompanyProfile = ({ aboutCompanyProfileData }: IpropsAboutCompanyProfileData) => {

    // console.log(aboutCompanyProfileData, "------------tabsection");

    const tabs = [
        { id: 'tab1', label: aboutCompanyProfileData?.leadership.heading, status: aboutCompanyProfileData?.leadership.status },
        { id: 'tab2', label: aboutCompanyProfileData?.journey.heading, status: aboutCompanyProfileData?.journey.status },
        { id: 'tab3', label: aboutCompanyProfileData?.team.heading, status: aboutCompanyProfileData?.team.status },
        { id: 'tab4', label: aboutCompanyProfileData?.brandStory.heading, status: aboutCompanyProfileData?.brandStory.status },
    ];

    const [activeTab, setActivetab] = useState(0);
    const [selectedTab, setSelectedTab] = useState(tabs.find(tab => tab.status === 1));
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isMobile, setIsMobile] = useState<boolean>(false);
    const mainSliderRef = useRef<Slider>(null);
    const thumbnailSliderRef = useRef<Slider>(null);
    const textSliderRef = useRef<Slider>(null);
    const [mainSlider, setMainSlider] = useState<Slider | null>(null);
    const [thumbnailSlider, setThumbnailSlider] = useState<Slider | null>(null);
    const [textSlider, setTextSlider] = useState<Slider | null>(null);
    const [activeSlide, setActiveSlide] = useState(0);

    const getFirstActiveTab = () => {
        if (aboutCompanyProfileData?.leadership.status === 1) return 0;
        if (aboutCompanyProfileData?.journey.status === 1) return 1;
        if (aboutCompanyProfileData?.team.status === 1) return 2;
        if (aboutCompanyProfileData?.brandStory.status === 1) return 3;
        return 0; // Default to 0 if none are active
    };

    // Ensure activeTab is always set to the first available tab
    const adjustedActiveTab = aboutCompanyProfileData &&
        [aboutCompanyProfileData?.leadership.status, aboutCompanyProfileData?.journey.status,
        aboutCompanyProfileData?.team.status, aboutCompanyProfileData?.brandStory.status].every(status => status !== 1)
        ? 0
        : activeTab !== 0 || getFirstActiveTab() === 0
            ? activeTab
            : getFirstActiveTab();

    useEffect(() => {
        if (adjustedActiveTab) {
            setTimeout(() => {
                if (mainSliderRef.current && thumbnailSliderRef.current && textSliderRef.current) {
                    setMainSlider(mainSliderRef.current);
                    setThumbnailSlider(thumbnailSliderRef.current);
                    setTextSlider(textSliderRef.current);
                }
            }, 100);
        }
    }, [adjustedActiveTab]);

    useEffect(() => {
        if (aboutCompanyProfileData) {
            setSelectedTab(tabs.find(tab => tab.status === 1));
        }
    }, [aboutCompanyProfileData]);

    // console.log(selectedTab, "--------------selectTab")

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    // const handleTabSelect = (tab: any, index: any) => {
    //     setSelectedTab(tab);
    //     setIsDropdownOpen(false);
    //     setActivetab(index);
    //     console.log(index);
    //     if (index === 0) {
    //         setIsDropdownOpen(!isDropdownOpen);
    //     } else {
    //         setIsDropdownOpen(false);
    //     }
    // };

    const handleTabSelect = (tab: any, index: number) => {
        setSelectedTab({ ...tab }); // Ensure a new object reference to trigger re-render
        setActivetab(index);

        // console.log("Selected Index:", index);

        // Ensure dropdown toggles correctly
        if (index === 0) {
            setIsDropdownOpen((prev) => !prev); // Use functional update to prevent stale state issues
        } else {
            setIsDropdownOpen(false);
        }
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
    const settings = useMemo(() => ({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        dots: false,
        speed: 300,
        infinite: true,
        autoplaySpeed: 5000,
        // autoplay: true,
        prevArrow: <PrevArrow onClick={() => { }} />,
        nextArrow: <NextArrow onClick={() => { }} />
    }), []);

    const settings1 = useMemo(() => ({
        slidesToShow: 5,
        slidesToScroll: 1,
        arrows: true,
        dots: false,
        speed: 300,
        infinite: true,
        autoplaySpeed: 5000,
        // autoplay: true,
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
    }), []);

    const MainSlidersettings = {
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        dots: false,
        speed: 300,
        infinite: true,
        autoplaySpeed: 5000,
        // autoplay: true,
        prevArrow: <PrevArrow onClick={() => { }} />,
        nextArrow: <NextArrow onClick={() => { }} />,
        asNavFor: thumbnailSlider && textSlider || undefined,
    }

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
        asNavFor: mainSlider && textSlider || undefined,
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

    const textSlidersettings = {
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        dots: false,
        speed: 300,
        infinite: true,
        autoplaySpeed: 5000,
        // autoplay: true,
        centerMode: true,
        centerPadding: '0px',
        prevArrow: <PrevArrow onClick={() => { }} />,
        nextArrow: <NextArrow onClick={() => { }} />,
        // beforeChange: (current: number, next: number) => setActiveSlide(next),
        asNavFor: mainSlider && thumbnailSlider || undefined,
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
    }

    if (!aboutCompanyProfileData?.status) {
        return null;
    }

    return (
        <>
            <section className="componay-profile-sec company-sec-for-desktop AboutUsPageMainProfileSec">
                <div className="container_">
                    <h3>{aboutCompanyProfileData?.heading}</h3>
                    {/* <div className="company-tab-heading for-desktop">
                        {aboutCompanyProfileData?.leadership.status && (
                            <Link href="javascript:void(0)" className={`tab-icon-for-slides ${activeTab == 0 ? 'active' : ''}`} onClick={() => setActivetab(0)}>{aboutCompanyProfileData?.leadership.heading}</Link>
                        )}
                        {aboutCompanyProfileData?.journey.status && (
                            <Link href="javascript:void(0)" className={`tab-icon-for-slides ${activeTab == 0 ? 'active' : ''}`} onClick={() => setActivetab(0)}>{aboutCompanyProfileData?.journey.heading}</Link>
                        )}
                        {aboutCompanyProfileData?.team.status && (
                            <Link href="javascript:void(0)" className={`tab-icon-for-slides ${activeTab == 0 ? 'active' : ''}`} onClick={() => setActivetab(0)}>{aboutCompanyProfileData?.team.heading}</Link>
                        )}
                        {aboutCompanyProfileData?.brandStory.status && (
                            <Link href="javascript:void(0)" className={`tab-icon-for-slides ${activeTab == 0 ? 'active' : ''}`} onClick={() => setActivetab(0)}>{aboutCompanyProfileData?.brandStory.heading}</Link>
                        )} */}
                    {/* <Link href="javascript:void(0)" className={`${activeTab == 1 ? 'active' : ''}`} onClick={() => setActivetab(1)}>{aboutCompanyProfileData?.journey.heading}</Link>
                        <Link href="javascript:void(0)" className={`${activeTab == 2 ? 'active' : ''}`} onClick={() => setActivetab(2)}>{aboutCompanyProfileData?.team.heading}</Link>
                        <Link href="javascript:void(0)" className={`${activeTab == 3 ? 'active' : ''}`} onClick={() => setActivetab(3)}>{aboutCompanyProfileData?.brandStory.heading}</Link> */}
                    {/* </div> */}
                    <div className="company-tab-heading for-desktop">
                        {aboutCompanyProfileData?.leadership.status === 1 && (
                            <Link
                                href="javascript:void(0)"
                                className={`tab-icon-for-slides ${adjustedActiveTab === 0 ? 'active' : ''}`}
                                onClick={() => setActivetab(0)}
                            >
                                {aboutCompanyProfileData?.leadership.heading}
                            </Link>
                        )}
                        {aboutCompanyProfileData?.journey.status === 1 && (
                            <Link
                                href="javascript:void(0)"
                                className={`tab-icon-for-slides ${adjustedActiveTab === 1 ? 'active' : ''}`}
                                onClick={() => setActivetab(1)}
                            >
                                {aboutCompanyProfileData?.journey.heading}
                            </Link>
                        )}
                        {aboutCompanyProfileData?.team.status === 1 && (
                            <Link
                                href="javascript:void(0)"
                                className={`tab-icon-for-slides ${adjustedActiveTab === 2 ? 'active' : ''}`}
                                onClick={() => setActivetab(2)}
                            >
                                {aboutCompanyProfileData?.team.heading}
                            </Link>
                        )}
                        {aboutCompanyProfileData?.brandStory.status === 1 && (
                            <Link
                                href="javascript:void(0)"
                                className={`tab-icon-for-slides ${adjustedActiveTab === 3 ? 'active' : ''}`}
                                onClick={() => setActivetab(3)}
                            >
                                {aboutCompanyProfileData?.brandStory.heading}
                            </Link>
                        )}
                    </div>
                    <div className="company-tab-heading for-mobile">
                        <Link href="javascript:void(0)" className="active tab-icon-for-slides" onClick={toggleDropdown}>
                            {selectedTab?.label} <FontAwesomeIcon icon={isDropdownOpen ? faChevronUp : faChevronDown} />
                        </Link>
                        {isDropdownOpen && (
                            <div className="tab-heading-slides">
                                <div className="tab-heading-slides-inner">
                                    {tabs.map((tab, originalIndex) => {
                                        if (!tab.status) return null;
                                        return (
                                            tab.id !== selectedTab?.id && (
                                                <Link key={tab.id} href="javascript:void(0)" onClick={() => handleTabSelect(tab, originalIndex)}>
                                                    {tab.label}
                                                </Link>
                                            )
                                        )
                                    }
                                    )}
                                </div>
                            </div>
                        )}
                        {/* <Link href="javascript:void(0)" className="active tab-icon-for-slides" onClick={toggleDropdown}>
                            {selectedTab.label} <i className={`fa-solid fa-chevron-${isDropdownOpen ? 'up' : 'down'} mobile-dropdown-for-tab`}></i>
                        </Link> */}
                        {/* {isDropdownOpen && (
                            <div className="tab-heading-slides">
                                <div className="tab-heading-slides-inner">
                                    {tabs.map((tab, index) => (
                                        <Link
                                            key={tab.id}
                                            href="javascript:void(0)"
                                            className={selectedTab.id === tab.id ? 'active' : ''}
                                            onClick={() => handleTabSelect(tab, index)}
                                        >
                                            {tab.label} <i className="fa-solid fa-chevron-down mobile-dropdown-for-tab"></i>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )} */}
                        {/* <div className="tab-heading-slides">
                            <div className="tab-heading-slides-inner">
                                {tabs.map((tab, index) => (
                                    <Link
                                        key={tab.id}
                                        href="javascript:void(0)"
                                        className={selectedTab.id === tab.id ? 'active' : ''}
                                        onClick={() => handleTabSelect(tab, index)}
                                    >
                                        {tab.label} <i className="fa-solid fa-chevron-down mobile-dropdown-for-tab"></i>
                                    </Link>
                                ))}
                            </div>
                        </div> */}
                        {/* <div className="tab-heading-slides">
                            <div className="tab-heading-slides-inner">
                                <Link
                                    href="javascript:void(0)"
                                    className="active"
                                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                >
                                    {selectedTab.label} <i className="fa-solid fa-chevron-down mobile-dropdown-for-tab"></i>
                                </Link>

                                {isDropdownOpen && (
                                    <div className="dropdown-tabs">
                                        {tabs
                                            .filter((tab) => tab.id !== selectedTab.id) // Remove active tab from dropdown
                                            .map((tab, index) => (
                                                <Link
                                                    key={tab.id}
                                                    href="javascript:void(0)"
                                                    className={selectedTab.id === tab.id ? "active" : ""}
                                                    onClick={() => handleTabSelect(tab, index + 1)}
                                                >
                                                    {tab.label}
                                                </Link>
                                            ))}
                                    </div>
                                )}
                            </div>
                        </div> */}
                    </div>
                </div>
                <div className="company-tab-content-sec">
                    <div className="company-content-slides container_ !border-none" key={activeTab}>
                        {aboutCompanyProfileData?.leadership.status === 1 && (
                            <div className={`company-content-slides-main LeaderShip ${adjustedActiveTab == 0 ? 'active' : ''}`} id="tab1">
                                {isMobile ? (
                                    <Slider {...settings} className="company-content-img-slides company-business-slider">
                                        {aboutCompanyProfileData?.leadership.leaders.map((item, index) => {
                                            return (
                                                <div className="company-man-left" key={index}>
                                                    <img src={item.image} />
                                                    <div className="red-profile-sec">
                                                        <p>{item.description}</p>
                                                        <h6>{item.name} | {item.designation}</h6>
                                                    </div>
                                                </div>
                                            )
                                        })}
                                    </Slider>
                                ) : (
                                    <div className="company-content-img-slides company-business-slider">
                                        {aboutCompanyProfileData?.leadership.leaders.map((item, index) => {
                                            return (
                                                <div className="company-man-left" key={index}>
                                                    <img src={item.image} />
                                                    <div className="red-profile-sec">
                                                        <p>{item.description}</p>
                                                        <h6>{item.name} | {item.designation}</h6>
                                                    </div>
                                                </div>
                                            )
                                        })}
                                    </div>
                                )}
                            </div>
                        )}
                        {aboutCompanyProfileData?.journey.status === 1 && (

                            <div className={`company-content-slides-main ${adjustedActiveTab === 1 ? 'active' : ''}`} id="tab2">
                                <div className="our-journey-tab-main-sec">
                                    <Slider ref={mainSliderRef} {...MainSlidersettings} className="our-journey-tab-section">
                                        {aboutCompanyProfileData?.journey.list.map((item, index) => {
                                            return (
                                                <div key={index} className="slide-item">
                                                    <img src={item.image} alt={`Slide ${index}`} />
                                                </div>
                                            )
                                        })}
                                    </Slider>

                                    <div className="SecondTabCollectiveSlider">
                                        <div className="year-img-sec">
                                            <div className="year-sec-main">
                                                <Slider ref={thumbnailSliderRef} {...thumbnailSlidersettings}>
                                                    {aboutCompanyProfileData?.journey?.list?.map((item, index) => (
                                                        <div
                                                            key={index}
                                                            className={`year-card h-[90px] ${index === activeSlide
                                                                ? "center-slideC"
                                                                : (index === (activeSlide - 1 + aboutCompanyProfileData.journey.list.length) % aboutCompanyProfileData.journey.list.length) ||
                                                                    (index === (activeSlide + 1) % aboutCompanyProfileData.journey.list.length)
                                                                    ? "adjacent-slide"
                                                                    : "slide"
                                                                }`}
                                                        >
                                                            <div className="year-card-inner">{item.name}</div>
                                                        </div>
                                                    ))}
                                                </Slider>
                                            </div>
                                        </div>
                                        <Slider ref={textSliderRef} {...textSlidersettings}>
                                            {aboutCompanyProfileData?.journey.list.map((item, index) => {
                                                return (
                                                    <p key={index} dangerouslySetInnerHTML={{ __html: item.description || "" }} />
                                                )
                                            })}
                                        </Slider>
                                    </div>
                                </div>
                            </div>
                        )}
                        {aboutCompanyProfileData?.team.status === 1 && (
                            <div className={`company-content-slides-main ${adjustedActiveTab == 2 ? 'active' : ''}`} id="tab3">
                                {aboutCompanyProfileData.team.list.length < 5 ? (
                                    <div className="flex flex-wrap gap-10 items-center justify-center">
                                        {aboutCompanyProfileData?.team.list.map((item, index) => {
                                            return (
                                                // <div key={index} className="flex flex-col items-center justify-center text-center w-64">
                                                //     <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                                                //     <p className="text-xl mt-2" style={{ fontFamily: "var(--AvenirLTStd-Heavy)" }}>{item.name}</p>
                                                //     <span className="text-lg">{item.designation}</span>
                                                //     {item.externalLink && (
                                                //         <Link href={item.externalLink} className="font-semibold flex items-center min-h-[30px] gap-5">Brief profile
                                                //             <svg xmlns="http://www.w3.org/2000/svg" width="10.333" height="10.333" viewBox="0 0 15.333 15.333">
                                                //                 <g id="noun-arrow-top-right-1916299" transform="translate(-6.808 -7)">
                                                //                     <path id="Path_735" data-name="Path 735" d="M8.935,7.752a.752.752,0,0,0,.752.752h9.885L7.028,21.049a.752.752,0,0,0,1.064,1.064L20.636,9.568v9.885a.752.752,0,0,0,1.5,0V7.752A.752.752,0,0,0,21.389,7H9.687A.752.752,0,0,0,8.935,7.752Z" transform="translate(0)" />
                                                //                 </g>
                                                //             </svg>
                                                //         </Link>
                                                //     )}
                                                // </div>
                                                <div key={index} className="flex flex-col items-center text-center w-64 min-h-[250px]">
                                                    <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                                                    <p className="text-xl mt-2" style={{ fontFamily: "var(--AvenirLTStd-Heavy)" }}>{item.name}</p>
                                                    <span className="text-lg">{item.designation}</span>
                                                    {item.externalLink ? (
                                                        <Link href={item.externalLink} className="font-semibold flex items-center gap-2 mt-2">
                                                            Brief profile
                                                            <svg xmlns="http://www.w3.org/2000/svg" width="10.333" height="10.333" viewBox="0 0 15.333 15.333">
                                                                <g id="noun-arrow-top-right-1916299" transform="translate(-6.808 -7)">
                                                                    <path id="Path_735" data-name="Path 735" d="M8.935,7.752a.752.752,0,0,0,.752.752h9.885L7.028,21.049a.752.752,0,0,0,1.064,1.064L20.636,9.568v9.885a.752.752,0,0,0,1.5,0V7.752A.752.752,0,0,0,21.389,7H9.687A.752.752,0,0,0,8.935,7.752Z" transform="translate(0)" />
                                                                </g>
                                                            </svg>
                                                        </Link>
                                                    ) : (
                                                        <div className="h-7"></div> // Placeholder for consistent alignment
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <div className="our-journey-tab-main-sec managementTeam">
                                        <Slider {...settings1} className="our-journey-tab-section management-team-tab-slider">
                                            {aboutCompanyProfileData?.team.list.map((item, index) => {
                                                // console.log(item,"-------------item")
                                                return (
                                                    <span key={index}>
                                                        <img src={item.image} />
                                                        <p className="font-[--AvenirLTStd-Heavy]">{item.name}</p>
                                                        <span>{item.designation}</span>
                                                    </span>
                                                )
                                            })}
                                        </Slider>
                                    </div>
                                )}
                            </div>
                        )}
                        {aboutCompanyProfileData?.brandStory.status === 1 && (
                            <div className={`company-content-slides-main ${adjustedActiveTab == 3 ? 'active' : ''}`} id="tab4">
                                <div className="quality-management-sec">
                                    <div className="quality-management-sec-inner-sec">
                                        <div className="quality-management-card-section" dangerouslySetInnerHTML={{ __html: aboutCompanyProfileData?.brandStory.description || "" }}>
                                            {/* <p>{aboutCompanyProfileData?.brandStory.description}
                                        </p> */}
                                            {/* <p>BirlaNu marks the next step inspired by the people we serve and driven by a passion for continuous growth. Rooted in connection, creativity, and sustainability: we empower homeowners, builders, and designers to bring vision to life, crafting innovative buildings and structures that stand the test of time. As the world evolves, we remain committed to shaping spaces where life unfolds and inspiring beautiful, lasting design with our customers at the heart of everything we do. BirlaNu isn’t just a name. It’s a reflection of purpose, a promise to be the partner you trust in building the future.</p> */}
                                        </div>
                                        <div className="quality-image-main for-desktop">
                                            <img src={aboutCompanyProfileData?.brandStory.image} className="quality-img" />
                                        </div>
                                        <div className="quality-image-main for-mobile">
                                            <img src={aboutCompanyProfileData?.brandStory.image} className="quality-img" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div >
            </section >
        </>
    );
}

export default CompanyProfile;