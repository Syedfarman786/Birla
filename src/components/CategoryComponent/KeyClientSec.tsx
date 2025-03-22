import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { CategoryClients } from "@/services/types/categoryPageType";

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

interface IPropsClient {
    clientData?: CategoryClients
}

const KeyClientsec = ({ clientData }: IPropsClient) => {

    // console.log(clientData, "-----clientData");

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
        slidesToShow: 5,
        slidesToScroll: 1,
        infinite: true,
        // autoplay:true,
        autoplaySpeed: 2500,
        arrows: true,
        dots: false,
        prevArrow: <PrevArrow onClick={() => { }} />,
        nextArrow: <NextArrow onClick={() => { }} />,
        responsive: [
            {
                breakpoint: 767,
                settings: {
                    slidesToShow: 1,
                    slidesToSroll: 1,
                }
            }
        ]
    }

    const status = parseInt(clientData?.status || "");
    if (!status) return null;

    return (
        <section className="about-page-center-mode-slider-sec charminar-slider-sec latest-project-sec key-clients-sec CategoryKeySec">
            <div className="charminar-slider-sec-main">
                <h2 className="main-heading">Key Clients</h2>
                <div className="container_">
                    <div id="solution-slider-mode-slider5">
                        <Slider {...settings}>
                            {clientData?.clients.map((item, index) => {
                                return (
                                    <div className="our-solution-card" key={index}>
                                        <img src={item.image} />
                                    </div>
                                )
                            })}
                            {/* <div className="our-solution-card">
                                <img src="img/key-client-img.png" />
                            </div>
                            <div className="our-solution-card">
                                <img src="img/key-client-img.png" />
                            </div>
                            <div className="our-solution-card">
                                <img src="img/key-client-img.png" />
                            </div>
                            <div className="our-solution-card">
                                <img src="img/key-client-img.png" />
                            </div>
                            <div className="our-solution-card">
                                <img src="img/key-client-img.png" />
                            </div>
                            <div className="our-solution-card">
                                <img src="img/key-client-img.png" />
                            </div> */}
                        </Slider>
                    </div>
                    <div id="solution-slider-mode-slider6">
                        <div className="mobile-key-slider">
                            {/* {clientData?.clients && clientData.clients.length > 5 ? ( */}
                                <Slider {...settings}>
                                    {clientData?.clients.map((item, index) => {
                                        return (
                                            <div className="mobile-key-slides" key={index}>
                                                <img src={item.image} />
                                            </div>
                                        )
                                    })}
                                </Slider>
                            {/* ) : ( */}
                                {/* <div className="grid grid-cols-4">
                                    {clientData?.clients.map((item, index) => {
                                        return (
                                            <div className="mobile-key-slides" key={index}>
                                                <img src={item.image} />
                                            </div>
                                        )
                                    })}
                                </div> */}
                            {/* )} */}
                            {/* <Slider {...settings}>
                                {clientData?.clients.map((item, index) => {
                                    return (
                                        <div className="mobile-key-slides" key={index}>
                                            <img src={item.image} />
                                        </div>
                                    )
                                })} */}
                            {/* <div className="mobile-key-slides">
                                    <img src="img/key-client-img.png" />
                                    <img src="img/key-client-img.png" />
                                    <img src="img/key-client-img.png" />
                                    <img src="img/key-client-img.png" />
                                </div>
                                <div className="mobile-key-slides">
                                    <img src="img/key-client-img.png" />
                                    <img src="img/key-client-img.png" />
                                    <img src="img/key-client-img.png" />
                                    <img src="img/key-client-img.png" />
                                </div>
                                <div className="mobile-key-slides">
                                    <img src="img/key-client-img.png" />
                                    <img src="img/key-client-img.png" />
                                    <img src="img/key-client-img.png" />
                                    <img src="img/key-client-img.png" />
                                </div> */}
                            {/* </Slider> */}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default KeyClientsec;
