import { ProductBenefits } from "@/services/types/productDetailType";
import React, { useState, useRef, useEffect } from "react";
import Slider from "react-slick";

interface IPropsBenefitData {
    benefits: ProductBenefits
}

const Benefits = ({ benefits }: IPropsBenefitData) => {

    // Create a ref for the slider
    const sliderRef = useRef<Slider>(null);
    // const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
    const [isMobile, setIsMobile] = useState<boolean>(false);

    useEffect(() => {
        if (typeof window !== 'undefined') {  // Ensures this code runs only on the client side
            const handleResize = () => setIsMobile(window.innerWidth <= 768);

            // Set the initial state based on window size
            setIsMobile(window.innerWidth <= 768);

            // Add resize eventcl listener
            window.addEventListener('resize', handleResize);

            // Cleanup the event listener on component unmount
            return () => window.removeEventListener('resize', handleResize);
        }
    }, []);

    const settings = {
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        dots: false,
        speed: 300,
        infinite: true,
        autoplaySpeed: 5000,
        // autoplay: true, 
        prevArrow: <PrevArrow onClick={() => { }} />,
        nextArrow: <NextArrow onClick={() => { }} />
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

    return (
        <section className="state-sec-main ProductDetailBenefitSec">
            <div className="container_">
                <h2 className="text-center mb-[24px] uppercase">Benefits</h2>
                {isMobile ? (
                    <Slider ref={sliderRef} {...settings}>
                        {benefits?.benefits.map((item: any, index) => (
                            <div key={index} className="!flex items-center justify-center gap-x-8">
                                <div className="gap-x-4 px-4">
                                    <img src={item.image} alt="" />
                                    <p>{item.title}</p>
                                </div>
                            </div>
                        ))}
                        {/* <div className="noise-free-mobile-slider">
                            {benefits?.benefits.map((item: any, index) => {
                                return (
                                    <div className="flex items-center gap-x-8" key={index}>
                                        <img src={item.image} alt="" className="m-auto" />
                                        <p className="w-full text-left">{item.title}</p>
                                    </div>
                                )
                            })} */}
                        {/* <div className="flex items-center gap-x-8">
                                <img src="/img/benefits-tick.png" alt="" className="m-auto" />
                                <p className="w-full text-left">Noise free <br /> in Monsoon</p>
                            </div>
                            <div className="flex items-center gap-x-8">
                                <img src="/img/benefits-tick.png" alt="" className="m-auto" />
                                <p className="w-full text-left">Keeps inside <br /> temperature cool</p>
                            </div>
                            <div className="flex items-center gap-x-8">
                                <img src="/img/benefits-tick.png" alt="" className="m-auto" />
                                <p className="w-full text-left">Corrosion <br /> Resistant</p>
                            </div>
                            <div className="flex items-center gap-x-8">
                                <img src="/img/benefits-tick.png" alt="" className="m-auto" />
                                <p className="w-full text-left">Economical</p>
                            </div> */}
                        {/* </div> */}
                        {/* <div className="noise-free-mobile-slider">
                            <div className="flex items-center gap-x-8">
                                <img src="/img/benefits-tick.png" alt="" className="m-auto" />
                                <p className="w-full text-left">Long Lasting</p>
                            </div>
                            <div className="flex items-center gap-x-8">
                                <img src="/img/benefits-tick.png" alt="" className="m-auto" />
                                <p className="w-full text-left">Uniform Thickness</p>
                            </div>
                            <div className="flex items-center gap-x-8">
                                <img src="/img/benefits-tick.png" alt="" className="m-auto" />
                                <p className="w-full text-left">Wind Resistant</p>
                            </div>
                            <div className="flex items-center gap-x-8">
                                <img src="/img/benefits-tick.png" alt="" className="m-auto" />
                                <p className="w-full text-left">Easy availability</p>
                            </div>
                        </div> */}
                    </Slider>
                ) : (
                    <div className="state-sec-inner gap-y-10">
                        {benefits?.benefits.map((item: any, index) => {
                            return (
                                <div className="flex items-center gap-x-8" key={index}>
                                    <img src={item.image} alt="" className="m-auto" />
                                    <p className="w-full text-left">{item.title}</p>
                                </div>
                            )
                        })}
                        {/* <div className="flex items-center gap-x-8">
                            <img src="/img/benefits-tick.png" alt="" className="m-auto" />
                            <p className="w-full text-left">Noise free <br /> in Monsoon</p>
                        </div>
                        <div className="flex items-center gap-x-8">
                            <img src="/img/benefits-tick.png" alt="" className="m-auto" />
                            <p className="w-full text-left">Keeps inside <br /> temperature cool</p>
                        </div>
                        <div className="flex items-center gap-x-8">
                            <img src="/img/benefits-tick.png" alt="" className="m-auto" />
                            <p className="w-full text-left">Corrosion <br /> Resistant</p>
                        </div>
                        <div className="flex items-center gap-x-8">
                            <img src="/img/benefits-tick.png" alt="" className="m-auto" />
                            <p className="w-full text-left">Economical</p>
                        </div>
                        <div className="flex items-center gap-x-8">
                            <img src="/img/benefits-tick.png" alt="" className="m-auto" />
                            <p className="w-full text-left">Long Lasting</p>
                        </div>
                        <div className="flex items-center gap-x-8">
                            <img src="/img/benefits-tick.png" alt="" className="m-auto" />
                            <p className="w-full text-left">Uniform Thickness</p>
                        </div>
                        <div className="flex items-center gap-x-8">
                            <img src="/img/benefits-tick.png" alt="" className="m-auto" />
                            <p className="w-full text-left">Wind Resistant</p>
                        </div>
                        <div className="flex items-center gap-x-8">
                            <img src="/img/benefits-tick.png" alt="" className="m-auto" />
                            <p className="w-full text-left">Easy availability</p>
                        </div> */}
                    </div>
                )
                }

            </div>
        </section>
    );
}

export default Benefits;