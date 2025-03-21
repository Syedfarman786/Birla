"use-client";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { CategoryData, CategorySubCategories, Data } from "@/services/types/categoryPageType";
import Link from "next/link";
import { useParams } from "next/navigation";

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
                    {charminarData?.subcategories && charminarData?.subcategories.length > 3 ? (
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
                        <div className="grid lg:grid-cols-4 xs:grid-cols-1 gap-5">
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
                        </div>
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
                    <div className="border border-[--red-color] mx-auto justify-center text-[--red-color] flex py-4 px-20 w-[20%] hover:bg-[--red-color] hover:text-white transition-all duration-300">
                        <Link href="#" className="text-inherit">Know More</Link>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default CharminarSliderSec;