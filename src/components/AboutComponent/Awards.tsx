import React, { useRef } from "react";
import Slider from "react-slick"; // Import react-slick
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Awards = () => {

    const sliderRef = useRef<Slider>(null);

    function PrevArrow({ onClick }: { onClick: () => void }){
        return (
        <div className="Newsroom-sec NewsRoomNav" onClick={onClick}>
            <div className="home-banner-slider-nav">
            <div className="home-banner-prev-icon newsroom-left-mobile-prev-icon">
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
            </div>
        </div>
        )
    };
    function NextArrow({ onClick }: { onClick: () => void }){
        return (
        <div className="Newsroom-sec NewsRoomNav" onClick={onClick}>
            <div className="home-banner-slider-nav">
            <div className="home-banner-next-icon newsroom-right-mobile-prev-icon">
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
            </div>
        </div>
        )
    };
    const settings = {
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: true,
        dots: false,
        speed: 300,
        infinite: true,
        autoplaySpeed: 5000,
        autoplay: true,
        centerMode: true,
        centerPadding: '0px',
        prevArrow: <PrevArrow onClick={() => {}} />,
        nextArrow: <NextArrow onClick={() => {}} />,
        responsive: [
            {
                breakpoint: 991,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                }
            }
        ],
    };

    return (
        <>
        <section className="about-page-center-mode-slider-sec">
            <div className="our-solution-sec">
                <div className="container_">
                <h3 className="main-heading">Recent Awards</h3>
                    <Slider ref={sliderRef} {...settings} className="solution-slider-mode-slider center-slider about-page-award-slider">
                        <div className="our-solution-card">
                            <img src="img/award-img1.png" />
                            <div>
                                <p>Charminar awarded as Superbrands <br />
                                2023 for 5th year in row </p>
                            </div>
                        </div>
                        <div className="our-solution-card">
                            <img src="img/award-img3.png" />
                            <div>
                                <p>Charminar as Brand of the <br />
                                Decade 2023 under Infrastructure <br />
                                Roofing Solutions by BARC Asia</p>
                            </div>
                        </div>
                        <div className="our-solution-card">
                            <img src="img/award-img2.png" />
                            <div>
                                <p>Charminar awarded as 
                                INDIA'S BEST BRAND
                                OF THE YEAR 2023 by IBC</p>
                            </div>
                        </div>
                        <div className="our-solution-card">
                            <img src="img/award-img3.png" />
                            <div>
                                <p>Charminar as Brand of the <br />
                                Decade 2023 under Infrastructure <br />
                                Roofing Solutions by BARC Asia</p>
                            </div>
                        </div>
                        <div className="our-solution-card">
                            <img src="img/award-img2.png" />
                            <div>
                                <p>Charminar as Brand of the <br />
                                Decade 2023 under Infrastructure <br />
                                Roofing Solutions by BARC Asia</p>
                            </div>
                        </div>
                    </Slider>
                </div>
            </div>
        </section>
        </>
    );

}

export default Awards;