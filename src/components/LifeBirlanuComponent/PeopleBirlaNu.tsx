"use client"
import { PeopleAtBirlaNu } from "@/services/types/lifeBirlaNuPageType";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Slider from "react-slick";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { faChevronUp } from "@fortawesome/free-solid-svg-icons";

const tabs = [
    { id: 'tab1', label: 'Culture' },
    { id: 'tab2', label: 'Benefits' },
    { id: 'tab3', label: 'Leadership & Development' },
    { id: 'tab4', label: 'Diversity & Inclusion' },
];

interface IPropsLifePeople {
    lifePeople?: PeopleAtBirlaNu
}

const PeopleBirlaNu = ({ lifePeople }: IPropsLifePeople) => {

    // console.log(lifePeople, "----------lifePeople")

    const [activeTab, setActivetab] = useState(0);
    const [selectedTab, setSelectedTab] = useState(tabs[0]);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isMobile, setIsMobile] = useState<boolean>(false);
    const mainSliderRef = useRef<Slider>(null);
    const thumbnailSliderRef = useRef<Slider>(null);
    const [mainSlider, setMainSlider] = useState<Slider>();
    const [thumbnailSlider, setThumbnailSlider] = useState<Slider>();
    const [activeSlide, setActiveSlide] = useState(0);
    const sliderRef = useRef<Slider>(null);

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const handleTabSelect = (tab: any, index: any) => {
        setSelectedTab(tab);
        setIsDropdownOpen(false);
        setActivetab(index);
        console.log(index);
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

    // const settings1 = {
    //     slidesToShow: 5,
    //     slidesToScroll: 1,
    //     arrows: true,
    //     dots: false,
    //     speed: 300,
    //     infinite: true,
    //     autoplaySpeed: 5000,
    //     autoplay: true,
    //     centerMode: true,
    //     centerPadding: '0px',
    //     prevArrow: <PrevArrow onClick={() => { }} />,
    //     nextArrow: <NextArrow onClick={() => { }} />,
    //     responsive: [
    //         {
    //             breakpoint: 991,
    //             settings: {
    //                 slidesToShow: 3,
    //                 slidesToScroll: 1,
    //             },
    //         },
    //         {
    //             breakpoint: 768,
    //             settings: {
    //                 slidesToShow: 1,
    //                 slidesToScroll: 1,
    //             }
    //         }
    //     ],
    // };

    // const MainSlidersettings = {
    //     slidesToShow: 1,
    //     slidesToScroll: 1,
    //     arrows: true,
    //     dots: false,
    //     speed: 300,
    //     infinite: true,
    //     autoplaySpeed: 5000,
    //     autoplay: false,
    //     prevArrow: <PrevArrow onClick={() => { }} />,
    //     nextArrow: <NextArrow onClick={() => { }} />,
    //     asNavFor: thumbnailSlider,
    // };

    // const thumbnailSlidersettings = {
    //     slidesToShow: 5,
    //     slidesToScroll: 1,
    //     arrows: false,
    //     dots: false,
    //     speed: 300,
    //     infinite: true,
    //     autoplaySpeed: 5000,
    //     autoplay: false,
    //     centerMode: true,
    //     centerPadding: '0px',
    //     prevArrow: <PrevArrow onClick={() => { }} />,
    //     nextArrow: <NextArrow onClick={() => { }} />,
    //     beforeChange: (current: number, next: number) => setActiveSlide(next),
    //     asNavFor: mainSlider,
    //     responsive: [
    //         {
    //             breakpoint: 991,
    //             settings: {
    //                 slidesToShow: 3,
    //                 slidesToScroll: 1,
    //             },
    //         },
    //         {
    //             breakpoint: 768,
    //             settings: {
    //                 slidesToShow: 1,
    //                 slidesToScroll: 1,
    //             }
    //         }
    //     ],
    // };

    // useEffect(() => {
    //     const handleResize = () => setIsMobile(window.innerWidth <= 768);
    //     handleResize();
    //     window.addEventListener("resize", handleResize);
    //     return () => window.removeEventListener("resize", handleResize);
    // }, []);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth <= 768);
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [])

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const handleResize = () => setIsMobile(window.innerWidth <= 768);

            setIsMobile(window.innerWidth <= 768);

            window.addEventListener('resize', handleResize);
            return () => window.removeEventListener('resize', handleResize);
        }
    }, []);

    useEffect(() => {
        if (mainSliderRef.current && thumbnailSliderRef.current) {
            setMainSlider(mainSliderRef.current);
            setThumbnailSlider(thumbnailSliderRef.current);
        }
    }, []);

    const itemsPerColumn = 3;
    const itemsMobilePerColumn = 2;
    const totalColumns = Math.ceil((lifePeople?.diversity.values.length || 0) / itemsPerColumn);
    const totalItemsCulture = lifePeople?.culture?.values?.length || 0;
    const totalItemsDiversity = lifePeople?.diversity?.values?.length || 0;

    const totalColumnsMobileCulture = Math.ceil(totalItemsCulture / itemsMobilePerColumn);
    const totalColumnsMobileDiversity = Math.ceil(totalItemsDiversity / itemsMobilePerColumn);

    console.log(totalColumnsMobileDiversity, "totalColumnsMobileCulture");

    const status = parseInt(lifePeople?.status || "");
    if (!status) return null;


    return (
        <section className="componay-profile-sec company-sec-for-desktop AboutUsPageMainProfileSec mt-[5%]">
            <div className="container_">
                <h3 className="!mb-2">{lifePeople?.heading}</h3>
                <p className="text-center lg:text-[22px] font-light mb-[3%] text-[#363636]">{lifePeople?.title}</p>
                <div className="company-tab-heading for-desktop" >
                    <Link href="javascript:void(0)" className={`tab-icon-for-slides ${activeTab == 0 ? 'active' : ''}`} onClick={() => setActivetab(0)} style={{ fontSize: "var(--font-16px)" }} >{lifePeople?.culture.heading}</Link>
                    <Link href="javascript:void(0)" className={`${activeTab == 1 ? 'active' : ''}`} onClick={() => setActivetab(1)} style={{ fontSize: "var(--font-16px)" }}>{lifePeople?.benefits.heading}</Link>
                    <Link href="javascript:void(0)" className={`${activeTab == 2 ? 'active' : ''}`} onClick={() => setActivetab(2)} style={{ fontSize: "var(--font-16px)" }}>{lifePeople?.leadership.heading}</Link>
                    <Link href="javascript:void(0)" className={`${activeTab == 3 ? 'active' : ''}`} onClick={() => setActivetab(3)} style={{ fontSize: "var(--font-16px)" }}>{lifePeople?.diversity.heading}</Link>
                </div>
                <div className="company-tab-heading for-mobile">

                    <Link href="javascript:void(0)" className="active tab-icon-for-slides" onClick={toggleDropdown}>
                        {selectedTab.label} <FontAwesomeIcon icon={isDropdownOpen ? faChevronUp : faChevronDown} />
                    </Link>
                    {/* <div className="peopleSerachBar relative w-full for-mobile">
                        <input type="text" placeholder="Serach here" className="bg-white p-3 text-[#333] w-full" />
                        <span className="w-[40px] h-[100%] absolute bg-[#a59186] right-[0] top-[0] text-white flex justify-center items-center"><i class="fas fa-search"></i></span>
                    </div> */}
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
            <div className="container_ company-tab-content-sec max-w-[100%] my-auto PeopleTabSec">
                <div className="company-content-slides" key={activeTab}>
                    <div className={`company-content-slides-main second-tab-mobile-main LeaderShip ${activeTab == 0 ? 'active' : ''}`} id="tab1">
                        {isMobile ? (
                            <div className="container_">
                                <Slider ref={sliderRef} {...settings}>
                                    {Array.from({ length: totalColumnsMobileCulture }).map((_, columnIndex) => (
                                        <div key={columnIndex}>
                                            {lifePeople?.culture?.values
                                                .slice(columnIndex * itemsMobilePerColumn, (columnIndex + 1) * itemsMobilePerColumn)
                                                .map((item, index) => (
                                                    <div className="flex flex-col items-center justify-center mt-5 lg:mt-0" key={`${columnIndex}-${index}`}>
                                                        <img src={item.image} className="w-[50px] h-[50px] object-contain" />
                                                        <p className="mt-3 text-lg text-center">{item.title}</p>
                                                        <p className="mt-2 text-md text-center">{item.description}</p>
                                                    </div>
                                                ))}
                                        </div>
                                    ))}
                                </Slider>
                            </div>
                        )
                            : (<div>
                                <p className="text-center text-xl text-[#4B4B4B]">{lifePeople?.culture.title}</p>
                                {lifePeople?.culture.values && lifePeople?.culture.values.length > 0 ? (
                                    <div className="grid lg:grid-cols-[25%_25%_35%] md:grid-cols-[47%_47%] justify-between mt-10">
                                        {Array.from({ length: totalColumns }).map((_, columnIndex) => (
                                            <div key={columnIndex}>
                                                {lifePeople?.culture.values
                                                    .slice(columnIndex * itemsPerColumn, (columnIndex + 1) * itemsPerColumn)
                                                    .map((item, index) => (
                                                        <div key={index} className="mb-16">
                                                            <img src={item.image} className="w-[55px] h-[50px]" />
                                                            <p className="font-bold mt-2 sm:mt-2 lg:mt-2 text-lg text-[#3A3A3A]">{item.title}</p>
                                                            <p className="sm:mt-1 lg:mt-1 text-md">{item.description}</p>
                                                        </div>
                                                    ))}
                                            </div>
                                        ))}
                                        <div className="bg-white p-5 lg:block md:hidden sm:hidden xs:hidden" style={{ boxShadow: "-6px 67px 10px -66px #848484" }}>
                                            <img src={lifePeople?.culture.image} className="h-full object-cover" />
                                        </div>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-[55%_40%] gap-[5%] mt-10">
                                        <div className="people-text-description" dangerouslySetInnerHTML={{ __html: lifePeople?.culture.description || "" }} />
                                        <div className="bg-white p-5 lg:block md:hidden sm:hidden xs:hidden" style={{ boxShadow: "-6px 67px 10px -66px #848484" }}>
                                            <img src={lifePeople?.culture.image} className="h-full w-full object-cover" />
                                        </div>
                                    </div>
                                )}
                            </div>)}
                    </div>
                    <div className={`company-content-slides-main second-tab-mobile-main ${activeTab == 1 ? 'active' : ''}`} id="tab2">
                        {isMobile ? (
                            <Slider ref={sliderRef} {...settings}>
                                {lifePeople?.benefits.values.map((item, index) => {
                                    return (
                                        <div className="flex flex-col items-center justify-center gap-6 px-6 py-8" key={index}>
                                            <div className="flex flex-col items-center justify-center text-center mb-5 lg:mb-0">
                                                <img src={item.image} className="w-[50px] h-[50px] " />
                                                <p className="mt-4 text-lg">{item.title}</p>
                                                <p className="mt-2 text-md leading-relaxed">
                                                    {item.description}
                                                </p>
                                            </div>
                                        </div>
                                    )
                                })}
                            </Slider>

                        ) : (

                            <div>
                                <p className="text-center text-lg">{lifePeople?.benefits.title}</p>
                                {lifePeople?.benefits.values && lifePeople?.benefits.values.length > 0 ? (
                                    <div className="grid lg:grid-cols-[60%_35%] lg:justify-between mt-10">
                                        <div>
                                            {lifePeople?.benefits.values.map((item, index) => {
                                                return (
                                                    <div key={index} className="mb-16">
                                                        <img src={item.image} className="w-[50px] h-[50px] object-contain" />
                                                        <p className="mt-2 text-lg font-bold">{item.title}</p>
                                                        <p className="mt-2 text-md">{item.description}</p>
                                                    </div>
                                                )
                                            })}
                                        </div>
                                        <div className="bg-white p-5 lg:block md:hidden sm:hidden xs:hidden" style={{ boxShadow: "-6px 67px 10px -66px #848484" }}>
                                            <img src={lifePeople?.benefits.image} className="h-full object-cover" />
                                        </div>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-2 mt-10">
                                        <div className="people-text-description" dangerouslySetInnerHTML={{ __html: lifePeople?.benefits.description || "" }} />
                                        <div className="bg-white p-5 lg:block md:hidden sm:hidden xs:hidden" style={{ boxShadow: "-6px 67px 10px -66px #848484" }}>
                                            <img src={lifePeople?.benefits.image} className="h-full w-full object-cover" />
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                    <div className={`company-content-slides-main second-tab-mobile-main ${activeTab == 2 ? 'active' : ''}`} id="tab3">
                        {isMobile ? (
                            <Slider ref={sliderRef} {...settings}>
                                {lifePeople?.leadership.values.map((item, index) => {
                                    return (
                                        <div className="flex flex-col items-center justify-center gap-6 px-6 py-8" key={index}>
                                            <div className="flex flex-col items-center justify-center text-center">
                                                <img src={item.image} className="w-[40px] h-[40px]" />
                                                <p className="mt-4 text-lg">{item.title}</p>
                                                <p className="mt-2 text-md leading-relaxed">
                                                    {item.description}
                                                </p>
                                            </div>
                                        </div>
                                    )
                                })}
                            </Slider>
                        ) : (
                            <div>
                                <p className="text-center text-lg">{lifePeople?.leadership.title}</p>
                                {lifePeople?.leadership.values && lifePeople.leadership.values.length > 0 ? (
                                    <div className="grid lg:grid-cols-[60%_35%] lg:justify-between mt-10">
                                        <div>
                                            {lifePeople?.leadership.values.map((item, index) => {
                                                return (
                                                    <div key={index} className="mb-16">
                                                        <img src={item.image} className="w-[50px] h-[50px] object-contain" />
                                                        <p className="mt-2 text-lg font-bold">{item.title}</p>
                                                        <p className="mt-2 text-md">{item.description}</p>
                                                    </div>
                                                )
                                            })}
                                        </div>
                                        <div className="bg-white p-5 lg:block md:hidden sm:hidden xs:hidden" style={{ boxShadow: "-6px 67px 10px -66px #848484" }}>
                                            <img src={lifePeople?.leadership.image} className="h-full object-cover" />
                                        </div>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-2 mt-10">
                                        <div className="people-text-description" dangerouslySetInnerHTML={{ __html: lifePeople?.leadership.description || "" }} />
                                        <div className="bg-white p-5 lg:block md:hidden sm:hidden xs:hidden" style={{ boxShadow: "-6px 67px 10px -66px #848484" }}>
                                            <img src={lifePeople?.leadership.image} className="h-full w-full object-cover" />
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                    <div className={`company-content-slides-main second-tab-mobile-main ${activeTab == 3 ? 'active' : ''}`} id="tab4">
                        {isMobile ? (
                            <Slider ref={sliderRef} {...settings}>
                                {Array.from({ length: totalColumnsMobileDiversity }).map((_, columnIndex) => (
                                    <div key={columnIndex}>
                                        {lifePeople?.diversity?.values
                                            .slice(columnIndex * itemsMobilePerColumn, (columnIndex + 1) * itemsMobilePerColumn)
                                            .map((item, index) => (
                                                <div className="flex flex-col items-center justify-center" key={`${columnIndex}-${index}`}>
                                                    <img src={item.image} className="w-[50px] h-[50px] object-contain" />
                                                    <p className="mt-3 text-lg text-center">{item.title}</p>
                                                    <p className="mt-2 text-md text-center">{item.description}</p>
                                                </div>
                                            ))}
                                    </div>
                                ))}
                            </Slider>
                        ) : (

                            <div>
                                <p className="text-center text-lg">{lifePeople?.diversity.title}</p>
                                {lifePeople?.diversity.values && lifePeople.benefits.values.length > 0 ? (
                                    <div className="grid lg:grid-cols-[25%_25%_35%] md:grid-cols-[47%_47%] justify-between mt-10">
                                        {Array.from({ length: totalColumns }).map((_, columnIndex) => (
                                            <div key={columnIndex}>
                                                {lifePeople?.diversity.values
                                                    .slice(columnIndex * itemsPerColumn, (columnIndex + 1) * itemsPerColumn)
                                                    .map((item, index) => {
                                                        console.log(item);
                                                        return (
                                                            <div key={index} className="mb-16">
                                                                <img src={item.image} className="w-[50px] h-[50px] object-contain" />
                                                                <p className="mt-2 sm:mt-2 lg:mt-2 text-lg font-bold">{item.title}</p>
                                                                <p className="sm:mt-1 lg:mt-1 text-md">{item.description}</p>
                                                            </div>
                                                        )
                                                    })}
                                            </div>
                                        ))}
                                        <div className="bg-white p-5 lg:block md:hidden sm:hidden xs:hidden" style={{ boxShadow: "rgb(132, 132, 132) -2px 67px 10px -62px" }}>
                                            <img src={lifePeople?.diversity.image} className="h-full object-cover" />
                                        </div>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-2 mt-10">
                                        <div className="people-text-description" dangerouslySetInnerHTML={{ __html: lifePeople?.diversity.description || "" }} />
                                        <div className="bg-white p-5 lg:block md:hidden sm:hidden xs:hidden" style={{ boxShadow: "-6px 67px 10px -66px #848484" }}>
                                            <img src={lifePeople?.diversity.image} className="h-full w-full object-cover" />
                                        </div>
                                    </div>
                                )}

                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default PeopleBirlaNu;