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

    const stadaloneData = [
        {
            value: "₹3375 Cr", title: "Revenue from Operations", img: <svg id="noun-money-7339566" xmlns="http://www.w3.org/2000/svg" width="117.756" height="115.189" viewBox="0 0 117.756 98.283">
                <path id="Path_83" data-name="Path 83" d="M50.557,63.131a4.447,4.447,0,1,0-4.45-4.444,4.454,4.454,0,0,0,4.45,4.444Zm0-6.083a1.635,1.635,0,1,1-1.633,1.633,1.634,1.634,0,0,1,1.633-1.633ZM87.192,33.713a4.449,4.449,0,1,0,4.45,4.45,4.454,4.454,0,0,0-4.45-4.45Zm0,6.083a1.635,1.635,0,1,1,1.633-1.633A1.629,1.629,0,0,1,87.192,39.8Zm40.556,11.654a1.4,1.4,0,0,0-.765-1.236l-8.6-4.427,8.624-4.64a1.4,1.4,0,0,0,.742-1.248,1.416,1.416,0,0,0-.765-1.242L84.415,16.77a1.381,1.381,0,0,0-1.305.011L57.969,30.3l-3.777-1.943h-.006l-.029-.017a.638.638,0,0,0-.092-.04A.28.28,0,0,0,54,28.275a.324.324,0,0,0-.069-.023l-.069-.017-.063-.017-.075-.012-.063-.011h-.069l.006.006h-.259l-.086.017-.046.011-.08.023-.057.023c-.023.011-.046.017-.069.029s-.057.029-.086.04l-.034.017h-.006L32.505,39.313a1.41,1.41,0,0,0,.023,2.5l2.07,1.064L10.738,55.7a1.405,1.405,0,0,0,.023,2.489l8.6,4.421-8.624,4.64a1.41,1.41,0,0,0,.023,2.5l8.6,4.427L10.738,78.8a1.405,1.405,0,0,0,.023,2.489l8.6,4.427-8.624,4.64A1.4,1.4,0,0,0,10,91.608a1.416,1.416,0,0,0,.765,1.242l42.573,21.887a1.393,1.393,0,0,0,1.311-.012L78.78,101.744v2.806a.648.648,0,0,0,.017.1.6.6,0,0,0,.017.069c.006.023.011.04.017.063s.023.063.034.1l.011.035v-.006a1.26,1.26,0,0,0,.144.276l.029.04.086.1.029.034v-.006c.04.04.08.075.121.109l.04.029.1.069.04.023v.006a1.651,1.651,0,0,0,.316.126l.04.011c.04.011.086.017.132.029H80a1.514,1.514,0,0,0,.161.012h.167l.052-.012.1-.017.052-.011.109-.034.04-.017c.052-.023.1-.046.155-.075L101.2,94.66a1.379,1.379,0,0,0,.121-.075c.017-.011.029-.023.046-.034a.5.5,0,0,0,.063-.052.814.814,0,0,0,.075-.069l.029-.023a.886.886,0,0,0,.069-.075l.023-.029.052-.069.029-.04c.011-.017.023-.04.035-.057a.5.5,0,0,1,.034-.057l.023-.046h.006c.012-.023.023-.052.035-.075l.017-.04c.012-.029.023-.057.035-.092l.011-.04a.539.539,0,0,0,.023-.092.447.447,0,0,0,.011-.092v-.2l-.006-4.128,25.084-13.47a1.405,1.405,0,0,0-.023-2.489l-8.6-4.421,8.624-4.64a1.41,1.41,0,0,0-.023-2.5l-8.6-4.421,8.624-4.64a1.4,1.4,0,0,0,.736-1.253ZM83.789,19.61l39.525,20.329-8.635,4.645L100.536,52.19l-4.622-2.374,15.851-8.526a1.408,1.408,0,0,0-.017-2.489L84.49,24.784a1.409,1.409,0,0,0-1.311.011l-17.553,9.44L61,31.861ZM68.663,35.8l15.195-8.175,24.216,12.453L92.879,48.253ZM53.548,31.195l3.777,1.943,7.652,3.933h.011L99.133,54.635V92.579l-17.541,9.44V64.575l-.006-.052a.146.146,0,0,0-.011-.069v-.017l-.012-.046a.3.3,0,0,0-.017-.069V64.3l-.029-.023-.023-.057-.017-.052-.011-.023c-.017-.034-.029-.069-.046-.1l-.035-.057-.034-.052c-.023-.029-.046-.057-.069-.092l-.012-.017v.006c-.023-.029-.052-.057-.075-.086l-.017-.017-.006-.011-.069-.057-.029-.023A.84.84,0,0,0,81,63.592l-.034-.029-.069-.04-.052-.029-.017-.011L73.187,59.55h-.006L45.929,45.533,38.277,41.6,36.2,40.526Zm15.96,29.626-15.614,8.4L29.672,56.773l15.614-8.4ZM37.635,44.429,42.251,46.8l-16.265,8.75a1.412,1.412,0,0,0,.017,2.5L53.261,72.06a1.393,1.393,0,0,0,1.311-.011l17.972-9.664,4.617,2.374-23.2,12.476-30.908-15.9L14.442,56.91ZM22.41,64.172,53.336,80.081a1.409,1.409,0,0,0,1.311-.011L78.781,67.093v8.359L53.968,88.8,14.437,68.462Zm0,11.556,30.926,15.9a1.409,1.409,0,0,0,1.311-.011L78.781,78.638V87L53.962,100.341l-30.914-15.9-8.612-4.433ZM53.967,111.9,14.436,91.567l7.974-4.289,30.926,15.909a1.409,1.409,0,0,0,1.311-.012L78.781,90.194v8.359Zm69.347-37.3L101.955,86.082V77.728l13.413-7.209Zm0-11.55-8.635,4.645-12.723,6.842.006-8.359,13.413-7.209Zm-8.63-6.916L101.967,62.97V54.622l13.413-7.209,7.945,4.088Z" transform="translate(-9.997 -16.612)" fill="#917261" />
            </svg>
        },
        {
            value: "₹154 Cr", title: "EBITDA", img: <svg id="noun-market-analysis-6673721" xmlns="http://www.w3.org/2000/svg" width="100.798" height="115.189" viewBox="0 0 100.798 115.189">
                <path id="Path_85" data-name="Path 85" d="M107.024,117.056h-6.961V72.962a1.432,1.432,0,0,0-1.432-1.432H84.9a1.432,1.432,0,0,0-1.432,1.432v44.094H78.1V90.374a1.432,1.432,0,0,0-1.432-1.432H62.929A1.432,1.432,0,0,0,61.5,90.374v26.667h-5.37V80.7A1.432,1.432,0,0,0,54.7,79.267H40.951A1.432,1.432,0,0,0,39.52,80.7v36.357H34.15V96.013a1.432,1.432,0,0,0-1.432-1.432H18.984a1.432,1.432,0,0,0-1.432,1.432v21.042H10.591a1.432,1.432,0,0,0,0,2.864h96.432a1.432,1.432,0,0,0,0-2.864ZM86.338,74.394H97.2v42.662H86.338ZM64.36,91.82H75.221v25.236H64.36ZM42.393,82.13H53.254v34.926H42.393ZM20.415,97.445H31.276v19.611H20.415ZM54.327,62.939a6.755,6.755,0,0,0,.371-2.232,6.884,6.884,0,1,0-12.828,3.456L29.863,75.034a6.922,6.922,0,1,0,1.919,2.121L43.79,66.285a6.863,6.863,0,0,0,9.048-.877l10.441,6.267a6.755,6.755,0,0,0-.371,2.232,6.884,6.884,0,0,0,13.768,0,6.792,6.792,0,0,0-1-3.567L87.845,58.924a6.869,6.869,0,1,0-1.962-2.083L73.716,68.256a6.863,6.863,0,0,0-8.947.95Zm-28.485,21.7a4.011,4.011,0,1,1,4.011-4.011A4.02,4.02,0,0,1,25.842,84.637ZM47.82,64.718a4.011,4.011,0,1,1,4.011-4.011A4.02,4.02,0,0,1,47.82,64.718ZM91.769,49.267a4.011,4.011,0,1,1-4.011,4.011A4.02,4.02,0,0,1,91.769,49.267ZM69.788,69.9a4.011,4.011,0,1,1-4.011,4.011A4.02,4.02,0,0,1,69.788,69.9ZM15.835,46.207H51.72a4.222,4.222,0,0,0,4.223-4.223V31.455a4.222,4.222,0,0,0-4.223-4.223l-35.885,0a4.222,4.222,0,0,0-4.223,4.223V41.988a4.23,4.23,0,0,0,4.223,4.218ZM14.49,31.461A1.361,1.361,0,0,1,15.85,30.1H51.734a1.361,1.361,0,0,1,1.359,1.359V41.989a1.361,1.361,0,0,1-1.359,1.359l-35.9,0a1.361,1.361,0,0,1-1.359-1.359V31.46Zm3.948,5.254a1.432,1.432,0,0,1,1.432-1.432h8.812a1.432,1.432,0,1,1,0,2.864H19.87A1.432,1.432,0,0,1,18.438,36.715Zm13.908,0a1.432,1.432,0,0,1,1.432-1.432h4.96a1.432,1.432,0,1,1,0,2.864h-4.96A1.432,1.432,0,0,1,32.347,36.715ZM91.77,41.121A18.2,18.2,0,1,0,73.582,22.933,18.2,18.2,0,0,0,91.77,41.121Zm0-33.527a15.33,15.33,0,1,1-15.33,15.33A15.344,15.344,0,0,1,91.77,7.594Z" transform="translate(-9.159 -4.731)" fill="#917261" />
                <text id="_" data-name="₹" transform="translate(81.872 26.571)" fill="#917261" fontSize="22" fontFamily="SegoeUI, Segoe UI"><tspan x="-5.93" y="0">₹</tspan></text>
            </svg>
        },
        {
            value: "₹35 Cr", title: "PAT", img: <svg id="noun-rupee-5050598" xmlns="http://www.w3.org/2000/svg" width="100.798" height="115.798" viewBox="0 0 89.188 89.188">
                <path id="Path_86" data-name="Path 86" d="M91.662,33.227a44.72,44.72,0,1,0,3.506,17.357,44.518,44.518,0,0,0-3.506-17.357Zm-3.4,33.266A41.051,41.051,0,1,1,91.47,50.574,40.769,40.769,0,0,1,88.258,66.493Z" transform="translate(-5.98 -5.99)" fill="#917261" />
                <path id="Path_87" data-name="Path 87" d="M68.121,29.414a1.844,1.844,0,0,0-1.844-1.844H33.984a1.844,1.844,0,0,0,0,3.688H43.7a9.877,9.877,0,0,1,9.657,7.873H34.015a1.844,1.844,0,1,0,0,3.688H53.409A9.863,9.863,0,0,1,43.7,50.956H34.481a1.85,1.85,0,0,0-1.307,3.161L56.134,77.079a1.823,1.823,0,0,0,1.307.537,1.844,1.844,0,0,0,1.307-3.151l-19.81-19.81H43.7A13.577,13.577,0,0,0,57.148,42.82h9.13a1.844,1.844,0,1,0,0-3.688h-9.17a13.549,13.549,0,0,0-4.114-7.873H66.277A1.844,1.844,0,0,0,68.121,29.414Z" transform="translate(-5.633 -5.704)" fill="#917261" />
            </svg>
        },
        {
            value: "46", title: "EPS", img: <svg id="noun-graph-7268464" xmlns="http://www.w3.org/2000/svg" width="99.865" height="115.798" viewBox="0 0 99.865 100.821">
                <path id="Path_84" data-name="Path 84" d="M77.57,0a1.575,1.575,0,0,0-1.339.827C67.57,17.02,54,27.657,40.07,34.3S11.833,43.524,2.033,43.63a1.582,1.582,0,0,0-1.1,2.71,1.571,1.571,0,0,0,1.123.453c10.319-.114,24.96-2.8,39.36-9.658s28.564-17.921,37.6-34.81v0a1.576,1.576,0,0,0,.114-1.2A1.583,1.583,0,0,0,77.57,0Zm8.2,7.854a1.566,1.566,0,0,0-1.359.792L71.434,31.136A1.578,1.578,0,0,0,72.793,33.5h3.994V99.261a1.573,1.573,0,0,0,1.568,1.564H93.2a1.574,1.574,0,0,0,1.583-1.564V33.5h3.978a1.575,1.575,0,0,0,1.363-2.363L87.134,8.65a1.566,1.566,0,0,0-1.359-.792Zm0,4.723L96.035,30.34H93.2a1.573,1.573,0,0,0-1.576,1.579V97.681H79.934l0-65.762a1.573,1.573,0,0,0-1.576-1.579h-2.84ZM52,40.435a1.573,1.573,0,0,0-1.579,1.576V99.26A1.576,1.576,0,0,0,52,100.824h14.85a1.57,1.57,0,0,0,1.564-1.564V42.011a1.57,1.57,0,0,0-1.564-1.575Zm1.583,3.159H65.266V97.685H53.583Zm-26.559,5.38a1.571,1.571,0,0,0-1.579,1.564V99.26a1.571,1.571,0,0,0,1.579,1.564H41.87a1.576,1.576,0,0,0,1.568-1.564V50.538a1.576,1.576,0,0,0-1.568-1.564Zm1.583,3.143H40.29V97.682H28.608ZM2.048,53.827h0A1.574,1.574,0,0,0,.465,55.395V99.261a1.576,1.576,0,0,0,1.579,1.564h14.85a1.57,1.57,0,0,0,1.564-1.564V55.395a1.573,1.573,0,0,0-1.564-1.568Zm1.583,3.147H15.314V97.681H3.632Z" transform="translate(-0.465 -0.004)" fill="#917261" />
            </svg>
        }
    ]

    return (
        <>
            <section className="componay-profile-sec company-sec-for-desktop AboutUsPageMainProfileSec InvestorPageTabSec" style={{ margin: "5% 0 0" }}>
                <div className="container_">
                    <h3>{financialData?.heading}</h3>
                    <div className="company-tab-heading for-desktop">
                        <Link href="javascript:void(0)" className={`tab-icon-for-slides ${activeTab == 0 ? 'active' : ''}`} onClick={() => setActivetab(0)}>{financialData?.standalone.heading}</Link>
                        <Link href="javascript:void(0)" className={`${activeTab == 1 ? 'active' : ''}`} onClick={() => setActivetab(1)}>{financialData?.consolidated.heading}</Link>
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
                <div className="company-tab-content-sec container_" key={activeTab}>
                    <div className="company-content-slides !border-none" style={{ background: "none", padding: 0 }}>
                        <div className={`company-content-slides-main LeaderShip ${activeTab == 0 ? 'active' : ''}`} id="tab1">
                            {isMobile ? (
                                <div className="financial-card-sec mt-5">
                                    <div className="container_">
                                        <Slider ref={sliderRef} {...settings}>
                                            {financialData?.consolidated.data.map((item, index) => {
                                                return (
                                                    <div className="financial-card" key={index}>
                                                        <img src={item.image} />
                                                        <h2>
                                                            {item.title}
                                                        </h2>
                                                        <p>
                                                            {item.description}
                                                        </p>
                                                    </div>
                                                )
                                            })}
                                        </Slider>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <div className="financial-card-sec" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "30px" }}>
                                        {financialData?.consolidated.data.map((item, index) => {
                                            return (
                                                <div className="financial-card transition-colors duration-300 ease-in-out" key={index} onMouseEnter={() => setHoveredIndex(index)}
                                                    onMouseLeave={() => setHoveredIndex(null)}>
                                                    <img src={hoveredIndex === index ? item.hoverImage : item.image} alt={item.title} />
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
                                </>
                            )}
                        </div>
                    </div>
                    <div className={`company-content-slides-main second-tab-mobile-main ${activeTab == 1 ? 'active' : ''}`} id="tab2">
                        <div className="financial-card-sec">
                            {financialData?.standalone.data.map((item, index) => {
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
                    </div>
                </div>
            </section >
        </>
    );
};

export default InvestorPageTabSec;