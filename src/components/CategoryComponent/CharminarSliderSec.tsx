"use-client";
import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { CategoryData, CategorySubCategories, Data } from "@/services/types/categoryPageType";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { PageService } from "@/services/api/endpoints/pageService";
import PopupForm from "./PopUpForm";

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
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="22.703" viewBox="0 0 12 22.703">
                <g id="noun-arrow-3134195" transform="translate(-23.523 0.067)">
                    <path id="Path_1" data-name="Path 1" d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z" transform="translate(0 0)" fill="#717171" />
                </g>
            </svg>
        </div>
    )
};

interface IPropsCharminarData {
    charminarData?: Data
}

const CharminarSliderSec = ({ charminarData }: IPropsCharminarData) => {

    const params = useParams()
    const category = params?.category as string;
    // console.log(category, "---------slug");

    // console.log(charminarData, "--------subCategoryData")

    const [isMobile, setIsMobile] = useState<boolean>(false);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const handleResize = () => setIsMobile(window.innerWidth <= 768);

            setIsMobile(window.innerWidth <= 768);

            window.addEventListener('resize', handleResize);
            return () => window.removeEventListener('resize', handleResize);
        }
    }, []);

    const settings = {
        slidesToShow: 4,
        slidestoScroll: 1,
        // autoplay:true,
        autoplaySpeed: 2500,
        infinite: true,
        arrows: true,
        prevArrow: <PrevArrow onClick={() => { }} />,
        nextArrow: <NextArrow onClick={() => { }} />,
        responsive: [
            {
                breakpoint: 991,
                settings: {
                    slidesToShow: 2,
                    slidestoScroll: 1,
                }
            },
            {
                breakpoint: 767,
                settings: {
                    slidesToShow: 1,
                    slidestoScroll: 1,
                }
            }
        ]
    }

    if (!charminarData?.subcategories.length) {
        return;
    }

    return (
        <section className="about-page-center-mode-slider-sec charminar-slider-sec CategoryPageCharminarSlider">
            <div className="charminar-slider-sec-main">
                <div className="container_">
                    <p className="pagination-content" dangerouslySetInnerHTML={{ __html: charminarData?.description }} />
                    <h2 className="main-heading" style={{ textTransform: "unset" }}>Our offerings</h2>
                </div>
                <div id="solution-slider-mode-slider3">
                    {isMobile ? (
                        <Slider {...settings}>
                            {charminarData?.subcategories.map((item, index) => {
                                // console.log(item, "-----------item")
                                return (
                                    // <Link href={`/${category}/${item.slug}`} passHref key={index}>
                                    <div className="our-solution-card" key={index}>
                                        <img src={item.thumbnail} />
                                        <div>
                                            <h3>{item.title}</h3>
                                            <p className="line-clamp-4">{item.shortDescription}</p>
                                            {/* <Link href={`/${category}/${item.slug}`} passHref className="main-btn">Enquire now</Link> */}
                                        </div>
                                    </div>
                                    // </Link>
                                )
                            })}
                        </Slider>
                    ) : (
                        <>

                            {charminarData?.subcategories && charminarData?.subcategories.length > 3 ? (
                                <Slider {...settings}>
                                    {charminarData?.subcategories.map((item, index) => {
                                        // console.log(item, "-----------item")
                                        return (
                                            // <Link href={`/${category}/${item.slug}`} passHref key={index}>
                                            <div className="our-solution-card" key={index}>
                                                <img src={item.thumbnail} className="w-full" />
                                                <div>
                                                    <h3>{item.title}</h3>
                                                    <p className="line-clamp-4">{item.shortDescription}</p>
                                                    {/* <Link href={`/${category}/${item.slug}`} passHref className="main-btn">Enquire now</Link> */}
                                                </div>
                                            </div>
                                            // </Link>
                                        )
                                    })}
                                </Slider>
                            ) : (
                                // <div className="grid lg:grid-cols-4 md:grid-cols-3 xs:grid-cols-1 lg:gap-10 gap-5">
                                //     {charminarData?.subcategories.map((item, index) => {
                                //         // console.log(item, "-----------item")
                                //         return (
                                //             // <Link href={`/${category}/${item.slug}`} passHref key={index}>
                                //             <div className="our-solution-card" key={index}>
                                //                 <img src={item.thumbnail} className="w-full" />
                                //                 <div>
                                //                     <h3>{item.title}</h3>
                                //                     <p className="line-clamp-4">{item.shortDescription}</p>
                                //                     {/* <Link href={`/${category}/${item.slug}`} passHref className="main-btn">Enquire now</Link> */}
                                //                 </div>
                                //             </div>
                                //             // </Link>
                                //         )
                                //     })}
                                // </div>
                                <div className="flex flex-wrap justify-center gap-5 lg:gap-20">
                                    {charminarData?.subcategories.map((item, index) => {
                                        return (
                                            <div className="our-solution-card w-full sm:w-[45%] lg:w-[23%]" key={index}>
                                                <img src={item.thumbnail} className="w-full" />
                                                <div>
                                                    <h3>{item.title}</h3>
                                                    <p className="line-clamp-4">{item.shortDescription}</p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </>
                    )}
                    {/* <Slider {...settings}>
                        {charminarData?.subcategories.map((item, index) => {
                            // console.log(item, "-----------item")
                            return (
                                // <Link href={`/${category}/${item.slug}`} passHref key={index}>
                                <div className="our-solution-card" key={index}>
                                    <img src={item.thumbnail} />
                                    <div>
                                        <h3>{item.title}</h3>
                                        <p>{item.shortDescription}</p>
                                        <Link href={`/${category}/${item.slug}`} passHref className="main-btn">Enquire now</Link>
                                    </div>
                                </div>
                                // </Link>
                            )
                        })} */}
                    {/* <div className="our-solution-card">
                            <img src="img/offering1.png" />
                            <div>
                                <h3>CPVC Pipes and Fittings</h3>
                                <p>Lorem Ipsum is simply dummy text of the printing, typesetting industry. Lorem Ipsum has been...</p>
                                <a href="#" className="main-btn">Enquire now</a>
                            </div>
                        </div>
                        <div className="our-solution-card">
                            <img src="img/offering2.png" />
                            <div>
                                <h3>UPVC Pipes and Fittings</h3>
                                <p>Lorem Ipsum is simply dummy text of the printing, typesetting industry. Lorem Ipsum has been...</p>
                                <a href="#" className="main-btn">Enquire now</a>
                            </div>
                        </div>
                        <div className="our-solution-card">
                            <img src="img/offering3.png" />
                            <div>
                                <h3>Column Pipes Systems</h3>
                                <p>Lorem Ipsum is simply dummy text of the printing, typesetting industry. Lorem Ipsum has been...</p>
                                <a href="#" className="main-btn">Enquire now</a>
                            </div>
                        </div>
                        <div className="our-solution-card">
                            <img src="img/offering4.png" />
                            <div>
                                <h3>SWR Pipes and Fittings</h3>
                                <p>Lorem Ipsum is simply dummy text of the printing, typesetting industry. Lorem Ipsum has been...</p>
                                <a href="#" className="main-btn">Enquire now</a>
                            </div>
                        </div> */}
                    {/* </Slider> */}
                </div>
            </div>
            {/* {isOpen && (
            <div
                className="bg-[rgba(0,_0,_0,_0.7)] w-full h-full fixed top-0 flex justify-center items-center z-[9999999]"
                onClick={closePopup}
            >
                <div
                    className="PopupSec bg-[#ece9e4] lg:w-[60%] w-[90%] mx-auto py-10 px-2 relative"
                    onClick={(e) => e.stopPropagation()}
                >
                    <div
                        className="closeIcon cursor-pointer bg-[#a59186] text-white flex justify-center items-center w-[30px] h-[30px] rounded-full border border-[#a59186] absolute top-[-9px] right-[-9px]"
                        onClick={closePopup}
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" strokeWidth="2" />
                            <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" strokeWidth="2" />
                        </svg>
                    </div>

                    <div className="container_">
                        <h2 className="text-[36px] text-[#a59186] mb-2 text-center">Write to us</h2>
                        <p className="lg:text-[21px] text-[17px] text-[#000] text-center mb-8">
                            Please fill out the form and our representative will contact you within 24hrs
                        </p>
                        <form onSubmit={handleSubmit(onSubmit)}>

                            <div className="PopupInnerField grid lg:grid-cols-2 grid-cols-1 lg:gap-y-8 gap-y-5 gap-x-10">
                                <input
                                    type="text"
                                    placeholder="Name"
                                    className="bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] rounded-[4px]"
                                    {...register("name", { required: true })}
                                />
                                {errors.name && <span>This field is required</span>}

                                <input
                                    type="text"
                                    placeholder="Phone"
                                    className="bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] rounded-[4px]"
                                    {...register("phone", { required: true })}
                                />
                                {errors.phone && <span>This field is required</span>}

                                <input
                                    type="text"
                                    placeholder="Email"
                                    className="bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] rounded-[4px]"
                                    {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
                                />
                                {errors.email && <span>This field is required and must be a valid email</span>}

                                <div className="relative w-full">
                                    <select
                                        className="w-full bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] focus:outline-none rounded-[4px] appearance-none"
                                        value={selected}
                                        {...register("enquiryType", { required: true })}
                                        onChange={(e) => setSelected(e.target.value)}
                                    >
                                        <option value="" disabled>
                                            Enquiry type
                                        </option>
                                        {options.map((option) => (
                                            <option key={option} value={option}>
                                                {option}
                                            </option>
                                        ))}
                                    </select>
                                    <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none bg-[#a59186] rounded-r-md">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                            <polygon points="12,16 6,10 18,10" fill="#f9f9f9" />
                                        </svg>
                                    </div>
                                </div>
                                {errors.enquiryType && <span>This field is required</span>}
                            </div>

                            <textarea
                                placeholder="Your query"
                                className="bg-[#f9f9f9] text-[#999999] resize-none w-full h-[100px] text-[17px] lg:mt-9 mt-6 py-[7px] px-[18px] rounded-[8px]"
                                {...register("query", { required: true })}
                            ></textarea>
                            {errors.query && <span>This field is required</span>}

                            <div className="PopupBtns mt-5 flex items-center gap-10">
                                <button
                                    className="bg-[#f3888c] text-[16px] px-5 py-1 text-white font-bold mt-4 border border-[#f3888c] transition-all duration-500 ease-linear hover:bg-white hover:border-[#f3888c] hover:text-red-500"
                                    style={{ letterSpacing: "1px" }}
                                    disabled={loading}
                                >
                                    {loading ? "Submitting..." : "Submit"}
                                </button>
                                <button
                                    type="button"
                                    className="px-5 py-1 text-[#000] font-bold text-[16px] mt-4 border border-[#f3888c] transition-all duration-500 ease-linear hover:bg-white hover:border-[#f3888c] hover:text-red-500"
                                    onClick={closePopup}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                        {message && <p>{message}</p>}
                    </div>
                </div>
            </div>
        )}
            <div className="border border-[--red-color] mx-auto justify-center text-[--red-color] flex py-4 px-20 w-[20%] hover:bg-[--red-color] hover:text-white transition-all duration-300">
                <Link href="#" className="text-inherit" onClick={openPopup}>Know More</Link>
            </div> */}
            <PopupForm options={["General", "Support", "Sales", "Feedback"]} />
        </section>
    );
}

export default CharminarSliderSec;