import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { motion } from "framer-motion";
import { ProductCertificate, ProductFaqs, ProductVideo } from "@/services/types/productDetailType";

const tabs = [
    { id: 'tab1', label: 'Certifications' },
    { id: 'tab2', label: 'Technical Specifications' },
    { id: 'tab3', label: 'Product Videos' },
    { id: 'tab4', label: 'FAQs' },
    { id: 'tab5', label: 'Additional Information (if any)' }
];

const faqData = [
    {
        question: "Lorem ipsum dolor sit amet, consectetur adipiscing elit?",
        answer:
            "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    },
    {
        question: "The standard chunk of Lorem Ipsum used since the 1500s?",
        answer:
            "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    },
    {
        question:
            "The generated Lorem Ipsum is therefore always free from repetition?",
        answer:
            "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    },
];

interface IPropsProductDetail {
    certifications: ProductCertificate;
    specification: string;
    faqs: ProductFaqs;
    videos: ProductVideo;
    thumbnail: string;
    information: string;
}

const ProductDetailPageProfileSec = ({ certifications, specification, faqs, videos, thumbnail, information }: IPropsProductDetail) => {
    const [activeTab, setActivetab] = useState(0);
    const [selectedTab, setSelectedTab] = useState(tabs[0]);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const toggleFaq = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const handleTabSelect = (tab: any, index: any) => {
        setSelectedTab(tab);
        setIsDropdownOpen(false); // Close the dropdown after selection
        setActivetab(index);
        // console.log('work');
    };
    // Create a ref for the slider
    const sliderRef = useRef<Slider>(null);
    // const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
    const [isMobile, setIsMobile] = useState<boolean>(false);


    useEffect(() => {

        // const handleResize = () => setIsMobile(window.innerWidth <= 768);
        // window.addEventListener('resize', handleResize);
        // return () => window.removeEventListener('resize', handleResize);

        if (typeof window !== 'undefined') {
            // Create a media query to detect mobile screen size
            const mediaQuery = window.matchMedia('(max-width: 768px)');

            // Set initial state based on the media query
            setIsMobile(mediaQuery.matches);

            // Define handleResize using matchMedia for responsive changes
            const handleResize = (e: MediaQueryListEvent) => {
                setIsMobile(e.matches);
            };

            // Add resize event listener for screen size changes
            mediaQuery.addEventListener('change', handleResize);

            // Cleanup the event listener on unmount
            return () => {
                mediaQuery.removeEventListener('change', handleResize);
            };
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

    return (
        <>
            <section className="componay-profile-sec company-sec-for-desktop product-detail-page-company-profile-sec ProductDetailPage">
                <div className="container_">
                    <div className="company-tab-heading for-desktop">
                        <Link href="javascript:void(0)" className={`tab-icon-for-slides ${activeTab == 0 ? 'active' : ''}`} onClick={() => setActivetab(0)}>Certifications</Link>
                        <Link href="javascript:void(0)" className={`${activeTab == 1 ? 'active' : ''}`} onClick={() => setActivetab(1)}>Technical Specifications</Link>
                        <Link href="javascript:void(0)" className={`${activeTab == 2 ? 'active' : ''}`} onClick={() => setActivetab(2)}>Product Videos</Link>
                        <Link href="javascript:void(0)" className={`${activeTab == 3 ? 'active' : ''}`} onClick={() => setActivetab(3)}>FAQs</Link>
                        <Link href="javascript:void(0)" className={`${activeTab == 4 ? 'active' : ''}`} onClick={() => setActivetab(4)}>Additional Information (if any)</Link>
                    </div>
                    <div className="company-tab-heading for-mobile">
                        <Link href="javascript:void(0)" className="active tab-icon-for-slides" onClick={toggleDropdown}>
                            {selectedTab.label} <i className={`fa-solid fa-chevron-${isDropdownOpen ? 'up' : 'down'} mobile-dropdown-for-tab`}></i>
                        </Link>
                        {isDropdownOpen && (
                            <div className="tab-heading-slides bg-white">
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
                <div className="company-tab-content-sec product-detail-company-tab-sec">
                    <div className="company-content-slides" key={activeTab}>
                        <div className={`company-content-slides-main LeaderShip ${activeTab == 0 ? 'active' : ''}`} id="tab1">
                            {isMobile ? (
                                <Slider ref={sliderRef} {...settings} className="company-content-img-slides company-business-slider">
                                    {certifications?.certifications.map((item: any, index) => {
                                        return (
                                            <div className="product-detail-solution-card" key={index}>
                                                <div className="our-solution-card">
                                                    <img src={item.image} />
                                                </div>
                                                <div>
                                                    <p>{item.title}</p>
                                                </div>
                                            </div>
                                        )
                                    })}
                                    {/* <div className="product-detail-solution-card">
                                        <div className="our-solution-card">
                                            <img src="img/award-img1.png" />
                                        </div>
                                        <div>
                                            <p>Charminar awarded as Superbrands <br />
                                                2023 for 5th year in row </p>
                                        </div>
                                    </div>
                                    <div className="product-detail-solution-card">
                                        <div className="our-solution-card">
                                            <img src="img/award-img2.png" />
                                        </div>
                                        <div>
                                            <p>Charminar awarded as Superbrands <br />
                                                2023 for 5th year in row </p>
                                        </div>
                                    </div> */}
                                </Slider>
                            ) : (
                                <div className="company-content-img-slides company-business-slider company-business-slider-for-product-detail">
                                    {certifications?.certifications.map((item: any, index) => {
                                        return (
                                            <div className="product-detail-solution-card" key={index}>
                                                <div className="our-solution-card">
                                                    <img src={item.image} />
                                                </div>
                                                <div>
                                                    <p>{item.title}</p>
                                                </div>
                                            </div>
                                        )
                                    })}
                                    {/* <div className="product-detail-solution-card">
                                    <div className="our-solution-card">
                                        <img src="img/award-img1.png" />
                                    </div>
                                    <div>
                                        <p>Charminar as Brand of the Decade 2023
                                        under Infrastructure Roofing Solutions by BARC Asia</p>
                                    </div>
                                </div>
                                <div className="product-detail-solution-card">
                                    <div className="our-solution-card">
                                        <img src="img/award-img2.png" />
                                    </div>
                                    <div>
                                        <p>Charminar awarded as Superbrands 2023 <br />

                                        for 5th year in row</p>
                                    </div>
                                </div>
                                <div className="product-detail-solution-card">
                                    <div className="our-solution-card">
                                        <img src="img/award-img3.png" />
                                    </div>
                                    <div>
                                        <p>Charminar awarded as <br />
                                        INDIA’S BEST BRAND OF THE YEAR 2023 <br />
                                        by IBC</p>
                                    </div>
                                </div> */}
                                </div>
                            )}
                        </div>
                        <div className={`company-content-slides-main second-tab-mobile-main ${activeTab == 1 ? 'active' : ''}`} id="tab2">
                            <div className="table-sec-main">
                                <div className="table-left-sec">
                                    {/* <img src="img/table-img.png" alt="table-img" /> */}
                                    {specification}
                                </div>
                                <div className="table-right-sec">
                                    <img src={thumbnail} alt="" />
                                </div>
                            </div>
                        </div>
                        <div className={`company-content-slides-main ${activeTab == 2 ? 'active' : ''}`} id="tab3">
                            {isMobile ? (

                                <Slider ref={sliderRef} {...settings}>
                                    {videos.videos.map((item: any, index) => {
                                        return (
                                            <div className="customer-left-sec" key={index}>
                                                <iframe
                                                    width="100%"
                                                    height="315"
                                                    src={item.video}
                                                    frameBorder="0"
                                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                    allowFullScreen
                                                />
                                                <div className="customer-profile-sec">
                                                    <div>
                                                        <p>{item.title}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        )
                                    })}
                                    {/* <div className="customer-left-sec">
                                        <iframe
                                            width="100%"
                                            height="315"
                                            src="https://www.youtube.com/embed/hjB8K3x03HI"
                                            frameBorder="0"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                        />
                                        <div className="customer-profile-sec">
                                            <div>
                                                <p>Charminar Roofing Sheets</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="customer-left-sec">
                                        <iframe
                                            width="100%"
                                            height="315"
                                            src="https://www.youtube.com/embed/hjB8K3x03HI"
                                            frameBorder="0"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                        />
                                        <div className="customer-profile-sec">
                                            <div>
                                                <p>दीजिए अपने व्यवसाय को नई ऊंचाई- चारमिनार
                                                    फ़ाइबर सीमेंट की रुफिंग चादरें</p>
                                            </div>
                                        </div>
                                    </div> */}
                                </Slider>

                            ) : (
                                <div className="product-video-sec">
                                    {videos.videos.map((item: any, index) => {
                                        return (
                                            <div className="customer-left-sec" key={index}>
                                                <iframe
                                                    width="100%"
                                                    height="315"
                                                    src={item.video}
                                                    frameBorder="0"
                                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                    allowFullScreen
                                                />
                                                <div className="customer-profile-sec">
                                                    <div>
                                                        <p>{item.title}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        )
                                    })}
                                    {/* <div className="customer-left-sec">
                                        <iframe
                                            width="100%"
                                            height="315"
                                            src="https://www.youtube.com/embed/hjB8K3x03HI"
                                            frameBorder="0"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                        />
                                        <div className="customer-profile-sec">
                                            <div>
                                                <p>Charminar Roofing Sheets</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="customer-left-sec">
                                        <iframe
                                            width="100%"
                                            height="315"
                                            src="https://www.youtube.com/embed/hjB8K3x03HI"
                                            frameBorder="0"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                        />
                                        <div className="customer-profile-sec">
                                            <div>
                                                <p>दीजिए अपने व्यवसाय को नई ऊंचाई- चारमिनार
                                                    फ़ाइबर सीमेंट की रुफिंग चादरें</p>
                                            </div>
                                        </div>
                                    </div> */}
                                </div>
                            )}

                        </div>
                        <div className={`company-content-slides-main faq-section ${activeTab == 3 ? 'active' : ''}`} id="tab4">
                            <div className="faq-sec">
                                {faqs.faqs.map((faq: any, index) => {
                                    const contentRef = useRef<HTMLDivElement>(null);
                                    const contentHeight = contentRef.current?.scrollHeight || 0;
                                    return (
                                        <div
                                            key={index}
                                            className={`faq-slides ${activeIndex === index ? "active" : ""} cursor-pointer transition-all duration-300`}
                                            onClick={() => toggleFaq(index)}
                                        >
                                            <div className="faq-heading">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="22.703"
                                                    height="12"
                                                    viewBox="0 0 22.703 12"
                                                    className={`transform transition-transform duration-300 ${activeIndex === index ? "rotate-90" : ""}`}
                                                >
                                                    <g id="noun-arrow-3134195" transform="translate(0 12) rotate(-90)">
                                                        <path id="Path_1" data-name="Path 1" d="M35.32,22.445a.644.644,0,0,1-.454.191.622.622,0,0,1-.454-.191l-10.7-10.7a.638.638,0,0,1,0-.907l10.7-10.7a.642.642,0,1,1,.907.907L25.074,11.292,35.32,21.538a.64.64,0,0,1,0,.907Z" transform="translate(-23.523 0.067)" fill="#717171" />
                                                    </g>
                                                </svg>
                                                <h3>{faq.title}</h3>
                                            </div>
                                            <motion.div
                                                initial={false}
                                                animate={{
                                                    height: activeIndex === index ? contentHeight : 0,
                                                }}
                                                transition={{
                                                    duration: 0.5,
                                                    ease: "easeInOut",
                                                }}
                                                className=" overflow-hidden"
                                            >
                                                <div ref={contentRef} className="faq-content-sec text-gray-600 text-sm mt-2">
                                                    <p>{faq.description}</p>
                                                </div>
                                            </motion.div>
                                        </div>
                                    );
                                })}
                                {/* <div className="faq-slides">
                                <div className="faq-heading">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="22.703" height="12" viewBox="0 0 22.703 12">
                                        <g id="noun-arrow-3134195" transform="translate(0 12) rotate(-90)">
                                            <path id="Path_1" data-name="Path 1" d="M35.32,22.445a.644.644,0,0,1-.454.191.622.622,0,0,1-.454-.191l-10.7-10.7a.638.638,0,0,1,0-.907l10.7-10.7a.642.642,0,1,1,.907.907L25.074,11.292,35.32,21.538a.64.64,0,0,1,0,.907Z" transform="translate(-23.523 0.067)" fill="#717171"/>
                                        </g>
                                    </svg>
                                    <h3>The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested.</h3>
                                </div>
                                <div className="faq-content-sec">
                                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. </p>
                                </div>

                            </div>
                            <div className="faq-slides">
                                <div className="faq-heading">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="22.703" height="12" viewBox="0 0 22.703 12">
                                        <g id="noun-arrow-3134195" transform="translate(0 12) rotate(-90)">
                                            <path id="Path_1" data-name="Path 1" d="M35.32,22.445a.644.644,0,0,1-.454.191.622.622,0,0,1-.454-.191l-10.7-10.7a.638.638,0,0,1,0-.907l10.7-10.7a.642.642,0,1,1,.907.907L25.074,11.292,35.32,21.538a.64.64,0,0,1,0,.907Z" transform="translate(-23.523 0.067)" fill="#717171"/>
                                        </g>
                                    </svg>
                                    <h3> The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic.</h3>
                                </div>
                                <div className="faq-content-sec">
                                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. </p>
                                </div>

                            </div>
                            <div className="faq-slides">
                                <div className="faq-heading">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="22.703" height="12" viewBox="0 0 22.703 12">
                                        <g id="noun-arrow-3134195" transform="translate(0 12) rotate(-90)">
                                            <path id="Path_1" data-name="Path 1" d="M35.32,22.445a.644.644,0,0,1-.454.191.622.622,0,0,1-.454-.191l-10.7-10.7a.638.638,0,0,1,0-.907l10.7-10.7a.642.642,0,1,1,.907.907L25.074,11.292,35.32,21.538a.64.64,0,0,1,0,.907Z" transform="translate(-23.523 0.067)" fill="#717171"/>
                                        </g>
                                    </svg>
                                    <h3>The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested.</h3>
                                </div>
                                <div className="faq-content-sec">
                                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. </p>
                                </div>

                            </div>
                            <div className="faq-slides">
                                <div className="faq-heading">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="22.703" height="12" viewBox="0 0 22.703 12">
                                        <g id="noun-arrow-3134195" transform="translate(0 12) rotate(-90)">
                                            <path id="Path_1" data-name="Path 1" d="M35.32,22.445a.644.644,0,0,1-.454.191.622.622,0,0,1-.454-.191l-10.7-10.7a.638.638,0,0,1,0-.907l10.7-10.7a.642.642,0,1,1,.907.907L25.074,11.292,35.32,21.538a.64.64,0,0,1,0,.907Z" transform="translate(-23.523 0.067)" fill="#717171"/>
                                        </g>
                                    </svg>
                                    <h3> The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic.</h3>
                                </div>
                                <div className="faq-content-sec">
                                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. </p>
                                </div>

                            </div>
                            <div className="faq-slides">
                                <div className="faq-heading">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="22.703" height="12" viewBox="0 0 22.703 12">
                                        <g id="noun-arrow-3134195" transform="translate(0 12) rotate(-90)">
                                            <path id="Path_1" data-name="Path 1" d="M35.32,22.445a.644.644,0,0,1-.454.191.622.622,0,0,1-.454-.191l-10.7-10.7a.638.638,0,0,1,0-.907l10.7-10.7a.642.642,0,1,1,.907.907L25.074,11.292,35.32,21.538a.64.64,0,0,1,0,.907Z" transform="translate(-23.523 0.067)" fill="#717171"/>
                                        </g>
                                    </svg>
                                    <h3>The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested.</h3>
                                </div>
                                <div className="faq-content-sec">
                                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. </p>
                                </div>

                            </div> */}
                            </div>
                        </div>
                        <div className={`company-content-slides-main ${activeTab == 4 ? 'active' : ''}`} id="tab5">
                            <div className="flex gap-5">
                                <div className="mt-[5px]">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18.492" height="16.067" viewBox="0 0 8.492 16.067">
                                        <path id="Path_1" data-name="Path 1" d="M8.348,15.932a.456.456,0,0,1-.321.135.44.44,0,0,1-.321-.135L.134,8.36a.451.451,0,0,1,0-.642L7.706.144a.454.454,0,1,1,.642.642L1.1,8.039l7.251,7.251a.453.453,0,0,1,0,.642Z" transform="translate(0 0)" fill="#717171" />
                                    </svg>
                                </div>
                                <div id="additional-content" dangerouslySetInnerHTML={{__html : information || ""}} />
                                    {/* <h3>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</h3>
                                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. </p> */}
                                {/* </div> */}
                            </div>
                            {/* <div className="faq-sec fiveth-tab">
                                <div className="faq-slides active">
                                    <div className="faq-heading">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="8.492" height="16.067" viewBox="0 0 8.492 16.067">
                                            <path id="Path_1" data-name="Path 1" d="M8.348,15.932a.456.456,0,0,1-.321.135.44.44,0,0,1-.321-.135L.134,8.36a.451.451,0,0,1,0-.642L7.706.144a.454.454,0,1,1,.642.642L1.1,8.039l7.251,7.251a.453.453,0,0,1,0,.642Z" transform="translate(0 0)" fill="#717171" />
                                        </svg>
                                        <h3>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</h3>
                                    </div>
                                    <div className="faq-content-sec">
                                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. </p>
                                    </div>
                                </div> */}
                            {/* <div className="faq-slides">
                                    <div className="faq-heading">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="8.492" height="16.067" viewBox="0 0 8.492 16.067">
                                            <path id="Path_1" data-name="Path 1" d="M8.348,15.932a.456.456,0,0,1-.321.135.44.44,0,0,1-.321-.135L.134,8.36a.451.451,0,0,1,0-.642L7.706.144a.454.454,0,1,1,.642.642L1.1,8.039l7.251,7.251a.453.453,0,0,1,0,.642Z" transform="translate(0 0)" fill="#717171" />
                                        </svg>
                                        <h3>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</h3>
                                    </div>
                                    <div className="faq-content-sec">
                                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. </p>
                                    </div>

                                </div>
                                <div className="faq-slides">
                                    <div className="faq-heading">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="8.492" height="16.067" viewBox="0 0 8.492 16.067">
                                            <path id="Path_1" data-name="Path 1" d="M8.348,15.932a.456.456,0,0,1-.321.135.44.44,0,0,1-.321-.135L.134,8.36a.451.451,0,0,1,0-.642L7.706.144a.454.454,0,1,1,.642.642L1.1,8.039l7.251,7.251a.453.453,0,0,1,0,.642Z" transform="translate(0 0)" fill="#717171" />
                                        </svg>
                                        <h3>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</h3>
                                    </div>
                                    <div className="faq-content-sec">
                                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. </p>
                                    </div>
                                </div> */}
                            {/* </div> */}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default ProductDetailPageProfileSec;