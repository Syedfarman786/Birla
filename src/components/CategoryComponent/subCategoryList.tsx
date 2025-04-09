import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css"
import { CategoryProducs, CategorySubCategories, Data } from "@/services/types/categoryPageType";
import Link from "next/link";
import PopUp from "../HomeComponents/PopUp";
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
        <div className="home-banner-slider-navs" onClick={onClick}>
            <div className="slider-right-btn">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="22.703" viewBox="0 0 12 22.703">
                    <g id="noun-arrow-3134195" transform="translate(-23.523 0.067)">
                        <path id="Path_1" data-name="Path 1" d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z" transform="translate(0 0)" fill="#717171" />
                    </g>
                </svg>
            </div>
        </div>
    )
};

interface IPropsSubCategory {
    productsData?: Data
}

const SubCategoryList = ({ productsData }: IPropsSubCategory) => {

    // console.log(productsData, "----------subcategory");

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
        slidesToShow: 3,
        slidestoScroll: 1,
        autoplay: true,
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

    if (!productsData?.products.length) {
        return null;
    }

    return (
        <>
            <section className="about-page-center-mode-slider-sec subCategoryListing charminar-slider-sec">
                <div className="charminar-slider-sec-main">
                    <div className="container_">
                        <p className="pagination-content" dangerouslySetInnerHTML={{ __html: productsData?.description }} />
                        <h2 className="main-heading">Our offerings</h2>
                        <div id="solution-slider-mode-slider3">

                            {isMobile ? (
                                <Slider {...settings}>
                                    {productsData?.products.map((item, index) => {
                                        return (

                                            <div className="our-solution-card" key={index}>
                                                <img src={item.thumbnail} />
                                                <div>
                                                    <h3>{item.title}</h3>
                                                    <p className="line-clamp-4">{item.shortDescription}</p>
                                                    {/* <Link href="#" className="main-btn">Know more</Link> */}
                                                </div>
                                            </div>
                                        )
                                    })}
                                </Slider>
                            ) : (
                                <>


                                    {productsData?.products && productsData?.products.length > 3 ? (
                                        <Slider {...settings}>
                                            {productsData?.products.map((item, index) => {
                                                return (

                                                    <div className="our-solution-card" key={index}>
                                                        <img src={item.thumbnail} />
                                                        <div>
                                                            <h3>{item.title}</h3>
                                                            <p className="line-clamp-4">{item.shortDescription}</p>
                                                            {/* <Link href="#" className="main-btn">Know more</Link> */}
                                                        </div>
                                                    </div>
                                                )
                                            })}
                                        </Slider>
                                    ) : (
                                        // <div className="grid grid-cols-3 xs:grid xs:grid-cols-1 gap-5">
                                        //     {productsData?.products.map((item, index) => {
                                        //         return (
                                        //             <div className="our-solution-card" key={index}>
                                        //                 <img src={item.thumbnail} />
                                        //                 <div>
                                        //                     <h3>{item.title}</h3>
                                        //                     <p className="line-clamp-4">{item.shortDescription}</p>
                                        //                     {/* <Link href="#" className="main-btn">Know more</Link> */}
                                        //                 </div>
                                        //             </div>
                                        //         )
                                        //     })}
                                        // </div>
                                        <div className="flex flex-wrap justify-center gap-5 lg:gap-20">
                                            {productsData?.products.map((item, index) => {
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

                                {productsData?.map((item, index) => {
                                    return (
                                        <div className="our-solution-card">
                                            <img src={item.thumbnail} />
                                            <div>
                                                <h3>{item.title}</h3>
                                                <p>{item.shortDescription}</p>
                                                <a href="#" className="main-btn">Enquire now</a>
                                            </div>
                                        </div>
                                    )
                                })} */}
                            {/* <div className="our-solution-card">
                                    <img src="img/charminar1.png" />
                                    <div>
                                        <h3>Charminar Fibre cement sheets</h3>
                                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been...</p>
                                        <a href="#" className="main-btn">Enquire now</a>
                                    </div>
                                </div>
                                <div className="our-solution-card">
                                    <img src="img/charminar3.png" />
                                    <div>
                                        <h3>Coloured Charminar Fibre
                                            cement sheets</h3>
                                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been...</p>
                                        <a href="#" className="main-btn">Enquire now</a>
                                    </div>
                                </div>
                                <div className="our-solution-card">
                                    <img src="img/charminar2.png" />
                                    <div>
                                        <h3>Fortune Non-asbestos roofing
                                            sheets</h3>
                                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been...</p>
                                        <a href="#" className="main-btn">Enquire now</a>
                                    </div>
                                </div>
                                <div className="our-solution-card">
                                    <img src="img/charminar3.png" />
                                    <div>
                                        <h3>Coloured Charminar Fibre
                                            cement sheets</h3>
                                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been...</p>
                                        <a href="#" className="main-btn">Enquire now</a>
                                    </div>
                                </div>
                                <div className="our-solution-card">
                                    <img src="img/charminar2.png" />
                                    <div>
                                        <h3>Fortune Non-asbestos roofing
                                            sheets</h3>
                                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been...</p>
                                        <a href="#" className="main-btn">Enquire now</a>
                                    </div>
                                </div> */}
                            {/* </Slider> */}
                        </div>
                    </div>
                </div>
            </section>
            <PopupForm options={["General", "Support", "Sales", "Feedback"]} />
        </>
    );
}

export default SubCategoryList;