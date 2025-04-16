"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { NewsroomNews, NewsroomPressRelease, NewsroomResourceLibrary } from "@/services/types/newroomPageType";
import { PageService } from "@/services/api/endpoints/pageService";
import { motion, AnimatePresence } from "framer-motion";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaCalendarAlt } from "react-icons/fa";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { faChevronUp } from "@fortawesome/free-solid-svg-icons";

const tabs = [
    { id: 'tab1', label: 'In the News' },
    { id: 'tab2', label: 'Press release' },
    { id: 'tab3', label: 'Resource Library' },
];

interface IPropsNews {
    newsroomNewsData?: NewsroomNews | null,
    currentPage: number,
    handlePrevious: () => void,
    handleNext: () => void,
    handlePageChange: (page: number) => void,
    setSearchQuery: (search: string) => void,
    handleSearch: () => void
}

const NewsroomTabSection = ({ newsroomNewsData, currentPage, handleNext, handlePageChange, handlePrevious, setSearchQuery, handleSearch }: IPropsNews) => {
    const [activeTab, setActivetab] = useState(0);
    const [selectedTab, setSelectedTab] = useState(tabs[0]);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isMobile, setIsMobile] = useState<boolean>(false);
    const [resourceLibraryData, setResourceLibraryData] = useState<NewsroomResourceLibrary | null>(null)
    const [pressData, setPressData] = useState<NewsroomPressRelease | null>(null)
    const [activeIndex, setActiveIndex] = useState<number | null>(0);
    const [fromDate, setFromDate] = useState<Date | null>(null);
    const [toDate, setToDate] = useState<Date | null>(null);


    const toggleAccordion = (index: number) => {
        setActiveIndex(prevIndex => (prevIndex === index ? null : index));
    };

    // console.log(newsroomNewsData, "---------newsroomData")

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const handleTabSelect = (tab: any, index: any) => {
        console.log(tab)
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

    const totalPages = newsroomNewsData?.pagination.lastPage || 1;

    const releaseData = [
        { title: "Announcement on production of SWR and Pressure Pipes at our Faridabad plant in Hindu Business Line" },
        { title: "BirlaNu promises better topline growth and product diversity" },
        { title: "BirlaNu launches its first ever TVC campaign – “Together, we Build”" },
        { title: "BirlaNu promises better topline growth and product diversity" },
        { title: "Announcement on production of SWR and Pressure Pipes at our Faridabad plant in Hindu Business Line" },
        { title: "Constructive Achievement – Interview by The Machinist" },
        { title: "BirlaNu promises better topline growth and product diversity" },
        { title: "Constructive Achievement – Interview by The Machinist" },
        { title: "Announcement on production of SWR and Pressure Pipes at our Faridabad plant in Hindu Business Line" },
        { title: "BirlaNu promises better topline growth and product diversity" },
        { title: "Constructive Achievement – Interview by The Machinist" },
    ]

    useEffect(() => {
        getResourceData()
        getPressData()
    }, [activeTab])

    const getResourceData = async () => {
        // console.log(activeTab)
        if (activeTab === 2) {
            const response = await PageService.getPageContent<NewsroomResourceLibrary>("newsroom/resource-library");
            // console.log(response, "-------respon")
            setResourceLibraryData(response);
        }
    }

    const getPressData = async () => {
        // console.log(activeTab)
        if (activeTab === 1) {
            const fromDateConvert = fromDate ? fromDate.toISOString() : "";
            const toDateConvert = toDate ? toDate.toISOString() : "";
            const response = await PageService.getPageContent<NewsroomPressRelease>(`newsroom/press-release?from=${fromDateConvert}&to=${toDateConvert}`);
            // console.log(response, "-------responPress")
            setPressData(response);
        }
    }

    return (
        <>
            <section className="componay-profile-sec company-sec-for-desktop AboutUsPageMainProfileSec" style={{ margin: "2% 0 3%" }}>
                <div className="container_">
                    {/* <h3 className="xs:text-[20px]">CORPORATE GOVERNANCE & STATUTORY DISCLOSURES</h3> */}
                    <div className="!justify-between company-tab-heading for-desktop NewsPress">
                        <div className="flex">
                            <Link href="javascript:void(0)" className={`tab-icon-for-slides ${activeTab == 0 ? 'active' : ''}`} onClick={() => setActivetab(0)} style={{ fontSize: "var(--font-16px)" }} >In the News</Link>
                            <Link href="javascript:void(0)" className={` ${activeTab == 1 ? 'active' : ''}`} onClick={() => setActivetab(1)} style={{ fontSize: "var(--font-16px)" }}>Press release</Link>
                            <Link href="javascript:void(0)" className={`${activeTab == 2 ? 'active' : ''}`} onClick={() => setActivetab(2)} style={{ fontSize: "var(--font-16px)" }}>Resource Library</Link>
                        </div>
                        <div className={`flex justify-between items-center`}>
                            {activeTab === 0 ? (
                                <div className="flex">
                                    <input
                                        type="text"
                                        placeholder="Search here"
                                        className="bg-[#EEEEEE] px-2"
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                    <button onClick={handleSearch} className="text-white p-4 bg-[var(--choco-color)]">
                                        <FontAwesomeIcon icon={faSearch}/>
                                    </button>
                                    {/* <FontAwesomeIcon icon={faSearch} className="text-white p-3 bg-[var(--choco-color)]" /> */}
                                </div>
                            ) : activeTab === 1 ? (
                                <>
                                    <div
                                        className="newsroomDatePicker"
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "10px",
                                            background: "#f3f3f3",
                                            padding: "8px 12px",
                                            borderRadius: "5px",
                                        }}
                                    >
                                        <span>From</span>
                                        <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
                                            <DatePicker
                                                selected={fromDate}
                                                onChange={(date) => setFromDate(date)}
                                                dateFormat="dd-MM-yyyy"
                                                placeholderText="DD-MM-YYYY"
                                                className="custom-input"
                                            />
                                            <FaCalendarAlt
                                                style={{
                                                    position: "absolute",
                                                    right: "10px",
                                                    color: "#888",
                                                    pointerEvents: "none",
                                                }}
                                            />
                                        </div>
                                        <span>To</span>
                                        <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
                                            <DatePicker
                                                selected={toDate}
                                                onChange={(date) => setToDate(date)}
                                                dateFormat="dd-MM-yyyy"
                                                placeholderText="DD-MM-YYYY"
                                                className="custom-input"
                                            />
                                            <FaCalendarAlt
                                                style={{
                                                    position: "absolute",
                                                    right: "10px",
                                                    color: "#888",
                                                    pointerEvents: "none",
                                                }}
                                            />
                                        </div>
                                    </div>
                                </>
                            ) : activeTab === 2 ? (
                                <></>
                            ) : (
                                <></>
                            )}
                        </div>
                    </div>
                    <div className="company-tab-heading for-mobile">
                        <Link href="javascript:void(0)" className="active tab-icon-for-slides" onClick={toggleDropdown}>
                            {selectedTab.label} <FontAwesomeIcon icon={isDropdownOpen ? faChevronUp : faChevronDown} />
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
                        {activeTab === 0 && (
                            <div className={`flex items-center my-5`}>
                                <input
                                    type="text"
                                    placeholder="Search here"
                                    className="bg-[#EEEEEE] p-4 w-full"
                                />
                                <FontAwesomeIcon icon={faSearch} className="text-white p-3 bg-[var(--choco-color)]" />
                            </div>
                        )}
                    </div>
                    <div className="company-tab-content-sec max-w-[100%] my-auto">
                        <div className="company-content-slides" key={activeTab}>
                            <div className={`company-content-slides-main second-tab-mobile-main LeaderShip ${activeTab == 0 ? 'active' : ''}`} id="tab1">
                                {newsroomNewsData && newsroomNewsData.data.length > 0 ? (
                                    <div className="grid !gap-10 md:grid-cols-2 xs:grid-cols-1 lg:grid-cols-3">
                                        {newsroomNewsData?.data.map((item, index) => {
                                            // const dateString = item.created_at;
                                            // const date = new Date(dateString);
                                            // const formattedDate = `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')
                                            //     }/${date.getFullYear()}`;
                                            // const time = date.toLocaleTimeString();
                                            return (
                                                <div key={index}>
                                                    <img src={item.thumbnail} className="w-full lg:h-[250px] md:h-[170px] h-[220px]" />
                                                    <div className="px-4 bg-[#fff]">
                                                        <p className="lg:text-[15px] text-[#707070] pt-4 h-6 mb-2">{item.date}</p>
                                                        <p className="lg:text-[17px] text-[#3A3A3A] font-bold pt-4 lg:h-16 lg:mb-3 mb-[5px]">{item.title}</p>
                                                        <p className="lg:text-[15px] text-[#707070] lg:pt-4 md:pt-0 lg:h-16 line-clamp-2">{item.shortDescription}</p>
                                                        <button className="px-4 py-2 border-[1px] lg:text-[18px] border-[var(--red-color)] text-[var(--red-color)] font-semibold my-4 transition-all duration-500 ease-in-out hover:bg-[--red-color] hover:text-white">
                                                            <Link href={item.link !== null ? item.link : `/newsroom/${item.slug}`}
                                                                target={item.link !== null ? "_blank" : "_self"}
                                                                rel={item.link !== null ? "noopener noreferrer nofollow" : undefined}>
                                                                Read more
                                                            </Link>
                                                        </button>
                                                    </div>
                                                </div>
                                            )
                                        })}
                                    </div>
                                ) : (
                                    <div className="flex space-x-4">
                                        <div className="animate-pulse flex-1">
                                            <div className="w-full h-[200px] bg-gray-200 shimmer" />
                                            <div className="px-4 bg-[#fff]">
                                                <p className="text-[10px] bg-gray-100 pt-4 h-6 shimmer" />
                                                <p className="text-lg bg-gray-100 font-bold pt-4 h-16 shimmer" />
                                                <p className="text-xs bg-gray-100 pt-4 h-12 line-clamp-2 shimmer" />
                                                <button className="px-4 py-2 text-[var(--red-color)] font-semibold my-4 bg-gray-100 shimmer" />
                                            </div>
                                        </div>
                                        <div className="animate-pulse flex-1">
                                            <div className="w-full h-[200px] bg-gray-200 shimmer" />
                                            <div className="px-4 bg-[#fff]">
                                                <p className="text-[10px] bg-gray-100 pt-4 h-6 shimmer" />
                                                <p className="text-lg bg-gray-100 font-bold pt-4 h-16 shimmer" />
                                                <p className="text-xs bg-gray-100 pt-4 h-12 line-clamp-2 shimmer" />
                                                <button className="px-4 py-2 text-[var(--red-color)] font-semibold my-4 bg-gray-100 shimmer" />
                                            </div>
                                        </div>
                                        <div className="animate-pulse flex-1">
                                            <div className="w-full h-[200px] bg-gray-200 shimmer" />
                                            <div className="px-4 bg-[#fff]">
                                                <p className="text-[10px] bg-gray-100 pt-4 h-6 shimmer" />
                                                <p className="text-lg bg-gray-100 font-bold pt-4 h-16 shimmer" />
                                                <p className="text-xs bg-gray-100 pt-4 h-12 line-clamp-2 shimmer" />
                                                <button className="px-4 py-2 text-[var(--red-color)] font-semibold my-4 bg-gray-100 shimmer" />
                                            </div>
                                        </div>
                                    </div>
                                )}
                                {/* <div className="grid !gap-20 md:grid-cols-2 lg:grid-cols-3">
                                    {newsroomNewsData && newsroomNewsData.data.length > 0 ?
                                        newsroomNewsData?.data.map((item, index) => {
                                            const dateString = item.created_at;
                                            const date = new Date(dateString);

                                            const formattedDate = `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')
                                                }/${date.getFullYear()}`;
                                            return (
                                                <div key={index}>
                                                    <img src={item.thumbnail} className="w-full h-[200px]" />
                                                    <div className="px-4 bg-[#fff]">
                                                        <p className="text-[15px] text-[#707070] pt-4 h-6 mb-2">{formattedDate}</p>
                                                        <p className="text-[22px] text-[#000] font-bold pt-4 h-16 mb-3">{item.title}</p>
                                                        <p className="text-[18px] text-[#707070] pt-4 h-12 line-clamp-2">{item.shortDescription}</p>
                                                        <button className="px-4 py-2 border-[1px] border-[var(--red-color)] text-[var(--red-color)] font-semibold my-4 transition-all duration-500 ease-in-out hover:bg-[--red-color] hover:text-white"><a href={item.link}>Read more</a></button>
                                                    </div>
                                                </div>
                                            )
                                        }) : (
                                            <div className="flex space-x-4">
                                                <div className="animate-pulse flex-1">
                                                    <div className="w-full h-[200px] bg-gray-200 shimmer" />
                                                    <div className="px-4 bg-[#fff]">
                                                        <p className="text-[10px] bg-gray-100 pt-4 h-6 shimmer" />
                                                        <p className="text-lg bg-gray-100 font-bold pt-4 h-16 shimmer" />
                                                        <p className="text-xs bg-gray-100 pt-4 h-12 line-clamp-2 shimmer" />
                                                        <button className="px-4 py-2 text-[var(--red-color)] font-semibold my-4 bg-gray-100 shimmer" />
                                                    </div>
                                                </div>
                                                <div className="animate-pulse flex-1">
                                                    <div className="w-full h-[200px] bg-gray-200 shimmer" />
                                                    <div className="px-4 bg-[#fff]">
                                                        <p className="text-[10px] bg-gray-100 pt-4 h-6 shimmer" />
                                                        <p className="text-lg bg-gray-100 font-bold pt-4 h-16 shimmer" />
                                                        <p className="text-xs bg-gray-100 pt-4 h-12 line-clamp-2 shimmer" />
                                                        <button className="px-4 py-2 text-[var(--red-color)] font-semibold my-4 bg-gray-100 shimmer" />
                                                    </div>
                                                </div>
                                                <div className="animate-pulse flex-1">
                                                    <div className="w-full h-[200px] bg-gray-200 shimmer" />
                                                    <div className="px-4 bg-[#fff]">
                                                        <p className="text-[10px] bg-gray-100 pt-4 h-6 shimmer" />
                                                        <p className="text-lg bg-gray-100 font-bold pt-4 h-16 shimmer" />
                                                        <p className="text-xs bg-gray-100 pt-4 h-12 line-clamp-2 shimmer" />
                                                        <button className="px-4 py-2 text-[var(--red-color)] font-semibold my-4 bg-gray-100 shimmer" />
                                                    </div>
                                                </div>
                                            </div>
                                        )
                                    }
                                </div> */}
                                {newsroomNewsData && newsroomNewsData.pagination.lastPage > 1 && (
                                    <div className="pagination-container flex justify-center pt-10">
                                        <button
                                            onClick={handlePrevious}
                                            disabled={currentPage === 1}
                                            className={`px-4 py-2 border ${currentPage === 1 ? "text-gray-400 bg-white" : "text-[var(--choco-color)] bg-white"}`}
                                        >
                                            Previous
                                        </button>

                                        {Array.from({ length: newsroomNewsData.pagination.lastPage }, (_, i) => (
                                            <button
                                                key={i + 1}
                                                onClick={() => handlePageChange(i + 1)}
                                                className={`px-4 py-2 border-r-[1px] border-[var(--choco-color)] ${currentPage === i + 1 ? "bg-[var(--choco-color)] text-white" : "bg-white text-[var(--choco-color)]"}`}
                                            >
                                                {i + 1}
                                            </button>
                                        ))}

                                        <button
                                            onClick={handleNext}
                                            disabled={currentPage === newsroomNewsData.pagination.lastPage}
                                            className={`px-4 py-2 border ${currentPage === newsroomNewsData.pagination.lastPage ? "text-gray-400 bg-white" : "text-[var(--choco-color)] bg-white"}`}
                                        >
                                            Next
                                        </button>
                                    </div>
                                )}
                            </div>
                            <div className={`company-content-slides-main second-tab-mobile-main ${activeTab == 1 ? 'active' : ''}`} id="tab2">
                                <div>
                                    {Object.entries(pressData?.data || {}).sort(([yearA], [yearB]) => parseInt(yearB) - parseInt(yearA)).map(([year, articles], index) => (
                                        <div key={year} className="PressReleaseTabSlides" style={{ background: "#f9f9f9", padding: "14px 20px" }}>
                                            <h6
                                                className="font-semibold text-m mb-5 text-black flex justify-between items-center gap-5 cursor-pointer"
                                                style={{ color: "#A59186", fontFamily: "var(--AvenirLTStd-Black)" }}
                                                onClick={() => toggleAccordion(index)}
                                            >
                                                {year}
                                                <img
                                                    src="img/press-release-down-arrow.png"
                                                    className={`arrow PressReleaseIcon ${activeIndex === index ? "rotate-180" : ""}`}
                                                    alt=""
                                                    style={{ width: "22px", transition: "transform 0.3s ease" }}
                                                />
                                            </h6>

                                            <AnimatePresence>
                                                {activeIndex === index && (
                                                    <motion.div
                                                        className="PressTabSlideInner"
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: "auto", opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                                    >
                                                        {articles.map((article: { title: string; shortDescription: string; date: string, pdf: string }, i: number) => (
                                                            <div key={i} className="border-b-[1px] border-gray-400 border-dashed mb-5">
                                                                <Link href={article.pdf} download target="_blank" rel="noopener noreferrer">
                                                                    <h4 className="text-lg font-bold mb-2 text-[#3A3A3A]">{article.title}</h4>
                                                                </Link>
                                                                <p className="text-sm text-gray-400">{article.shortDescription}</p>
                                                                <p className="text-sm text-gray-400">{article.date}</p>
                                                            </div>
                                                        ))}
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    ))}
                                </div>
                                {/* <div className="pagination-container flex justify-center mt-8">
                                    <button
                                        onClick={handlePrevious}
                                        disabled={currentPage === 1}
                                        className={`px-4 py-2 border ${currentPage === 1 ? "text-gray-400 bg-white" : "text-[var(--choco-color)] bg-white"}`}
                                    >
                                        Previous
                                    </button>
                                    {Array.from({ length: totalPages }, (_, i) => (
                                        <button
                                            key={i + 1}
                                            onClick={() => handlePageChange(i + 1)}
                                            className={`px-4 py-2 border-r-[1px] border-[var(--choco-color)] ${currentPage === i + 1 ? "bg-[var(--choco-color)] text-white" : "bg-white text-[var(--choco-color)]"}`}
                                        >
                                            {i + 1}
                                        </button>
                                    ))}
                                    <button
                                        onClick={handleNext}
                                        disabled={currentPage === totalPages}
                                        className={`px-4 py-2 border ${currentPage === totalPages ? "text-gray-400 bg-white" : "text-[var(--choco-color)] bg-white"}`}
                                    >
                                        Next
                                    </button>
                                </div> */}
                            </div>
                            <div className={`company-content-slides-main second-tab-mobile-main ${activeTab == 2 ? 'active' : ''}`} id="tab3">
                                {resourceLibraryData && resourceLibraryData.data.length > 0 ? (
                                    <div className="grid !gap-10 md:grid-cols-2 xs:grid-cols-1 lg:grid-cols-3">
                                        {resourceLibraryData?.data.map((item, index) => {
                                            return (
                                                <div className="bg-white flex gap-5 p-5 ResourcesTabCard" key={index}>
                                                    <img src={item.thumbnail} className="w-[100px] h-auto" />
                                                    <div>
                                                        <p className="text-lg pr-5 min-h-[55px]">{item.title}</p>
                                                        <button className="px-4 py-1 border-[1px] flex items-center mt-2 border-gray-400 text-gray-500 font-bold">
                                                            <img src="img/newsroom-download-icon.png" alt="" style={{ width: "17px", marginRight: "8px" }} />
                                                            <Link href={item.pdf} download target="_blank" rel="noopener noreferrer">
                                                                Download
                                                            </Link>
                                                        </button>
                                                    </div>
                                                </div>
                                            )
                                        })}
                                    </div>
                                ) : (
                                    <div className="flex space-x-5 justify-between">
                                        <div className="bg-white flex gap-10 p-5 animate-pulse">
                                            <div className="w-[100px] h-[100px] bg-gray-200 shimmer" />
                                            <div className="flex-1">
                                                <div className="h-6 bg-gray-200 shimmer mb-3 w-3/4" />
                                                <div className="w-24 h-8 bg-gray-200 shimmer mt-3" />
                                            </div>
                                        </div>
                                        <div className="bg-white flex gap-10 p-5 animate-pulse">
                                            <div className="w-[100px] h-[100px] bg-gray-200 shimmer" />
                                            <div className="flex-1">
                                                <div className="h-6 bg-gray-200 shimmer mb-3 w-3/4" />
                                                <div className="w-24 h-8 bg-gray-200 shimmer mt-3" />
                                            </div>
                                        </div>
                                        <div className="bg-white flex gap-10 p-5 animate-pulse">
                                            <div className="w-[100px] h-[100px] bg-gray-200 shimmer" />
                                            <div className="flex-1">
                                                <div className="h-6 bg-gray-200 shimmer mb-3 w-3/4" />
                                                <div className="w-24 h-8 bg-gray-200 shimmer mt-3" />
                                            </div>
                                        </div>
                                    </div>
                                )}
                                {/* <div className="grid !gap-10 md:grid-cols-2 lg:grid-cols-3">
                                    {resourceLibraryData?.data.map((item, index) => {
                                        return (
                                            <div className=" bg-white flex gap-10 p-5" key={index}>
                                                <img src={item.thumbnail} className="w-[100px] h-auto" />
                                                <div>
                                                    <p className="text-lg pr-5">{item.title}</p>
                                                    <button
                                                        className="px-4 py-1 border-[1px] mt-3 border-[--red-color] text-[--red-color] font-bold transition-all duration-500 ease-in-out hover:bg-[--red-color] hover:text-white">
                                                        <a href={item.pdf} download target="_blank" rel="noopener noreferrer">
                                                            Download
                                                        </a>
                                                    </button>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div> */}
                            </div>
                        </div>
                    </div>
                </div>

            </section>
        </>
    );
}

export default NewsroomTabSection;