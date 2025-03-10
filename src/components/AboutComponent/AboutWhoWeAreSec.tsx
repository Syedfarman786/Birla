import React, {useState, useRef, useEffect } from "react";
import Slider from "react-slick"; // Import react-slick
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { WhoWeAre } from "@/services/types/aboutPageTypes";

interface IPropsAboutBanner{
    aboutWhoWeAreData ?: WhoWeAre
}

const Awards = ({aboutWhoWeAreData} : IPropsAboutBanner) => {
    const sliderRef = useRef<Slider>(null);
    const [isMobile, setIsMobile] = useState<boolean>(false);
    
     useEffect(() => {
        if (typeof window !== 'undefined') {  
            const handleResize = () => setIsMobile(window.innerWidth <= 768);
            setIsMobile(window.innerWidth <= 768);
            window.addEventListener('resize', handleResize);
            return () => window.removeEventListener('resize', handleResize);
        }
    }, []);

    // Slider settings    
    function PrevArrow({ onClick }: { onClick: () => void }){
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
    function NextArrow({ onClick }: { onClick: () => void }){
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
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: true,
        dots: false,
        speed: 300,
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
            },
            {
                breakpoint: 767,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                }
            }
        ],
    };

    if(!aboutWhoWeAreData?.status){
        return null;
    }

    return (
        <>
        <section className="about-page-center-mode-slider-sec AboutWhoWeAreSec mt-[4%]">
            <div className="our-solution-sec">
                <div className="container_">
                <h3 className="main-heading mb-8">{aboutWhoWeAreData?.heading}</h3>
                <div>
                    {aboutWhoWeAreData && aboutWhoWeAreData?.images.length> 3 ?
                            <Slider ref={sliderRef} {...settings} className="solution-slider-mode-slider center-slider about-page-award-slider">
                                {aboutWhoWeAreData?.images.map((items, index) => {
                                    return(
                                        <div className="our-solution-card" key={index}>
                                            <img src={items} />
                                        </div>
                                    );
                                } )}
                            </Slider>
                            : 
                            <div className="AboutPageDesktopWeAreImgSec mb-20">
                                {aboutWhoWeAreData?.images.map((items, index) => {
                                    return(
                                        <div className="our-solution-card" key={index}>
                                            <img src={items} />
                                        </div>
                                    );
                                } )}
                            </div>

                        }
                        <div className="AboutWhoWeAreSecContent" dangerouslySetInnerHTML={{__html : aboutWhoWeAreData?.description || ""}}>
                            {/* <p>{aboutWhoWeAreData?.description}</p> */}
                        </div> 
                    </div>
                </div>
            </div>
        </section>
        </>
    );

}

export default Awards;