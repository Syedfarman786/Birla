import React, { useRef } from "react";
import Slider from "react-slick"; // Import react-slick
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const CoreCompetencies = () => {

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
        slidesToShow: 2,
        slidesToScroll: 1,
        arrows: true,
        dots: false,
        speed: 300,
        infinite: true,
        autoplaySpeed: 5000,
        autoplay: true,
        prevArrow: <PrevArrow onClick={() => {}} />,
        nextArrow: <NextArrow onClick={() => {}} />,
        responsive: [
            {
                breakpoint: 991,
                settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
                },
            }
        ],
    };

    return (
        <>
        <section className="home-banner-main about-us-banner about-page-core-sec">
            <div className="container_">
                <div className="home-banner-inner">
                    <div className="home-banner-slide">
                        <img src="img/core-img.png" />
                        <div className="banner-slide-content">
                        <h3>Core Competencies</h3>
                        <p>BirlaNu's edge is defined by its core competencies. With a focus on innovation, quality, and efficiency, we lead with products that drive value and sustainability. Explore the pillars that power our success.</p>
                        </div>
                    </div>
                </div>
                <Slider ref={sliderRef} {...settings} className="company-content-img-slides customer-slider">
                    <div className="company-man-left">
                        <div className="red-profile-sec">
                        <h6>Our Talent</h6>
                        <p>With over 3,950 employees, BirlaNu fosters a workplace where everyone is treated with respect. We focus on inspiring, empowering, and engaging our team, creating an environment that supports personal growth and maximizes potential. Our talent management is central to driving BirlaNu's success and innovation.</p>
                        </div>
                    </div>
                    <div className="company-man-left">
                        <div className="red-profile-sec">
                        <h6>Operational Excellence</h6>
                        <p>BirlaNu maintains high-capacity utilization and ensures efficient operations with swift dispatch times. By implementing process innovations and streamlined methods, we achieve higher margins and deliver premium-quality products, reinforcing our reputation for operational excellence in a competitive market.</p>
                        </div>
                    </div>
                    <div className="company-man-left">
                        <div className="red-profile-sec">
                        <h6>Our Talent</h6>
                        <p>With over 3,950 employees, BirlaNu fosters a workplace where everyone is treated with respect. We focus on inspiring, empowering, and engaging our team, creating an environment that supports personal growth and maximizes potential. Our talent management is central to driving BirlaNu's success and innovation.</p>
                        </div>
                    </div>
                    <div className="company-man-left">
                        <div className="red-profile-sec">
                        <h6>Operational Excellence</h6>
                        <p>BirlaNu maintains high-capacity utilization and ensures efficient operations with swift dispatch times. By implementing process innovations and streamlined methods, we achieve higher margins and deliver premium-quality products, reinforcing our reputation for operational excellence in a competitive market.</p>
                        </div>
                    </div>
                </Slider>
            </div>
        </section>
        </>
    );
}

export default CoreCompetencies;