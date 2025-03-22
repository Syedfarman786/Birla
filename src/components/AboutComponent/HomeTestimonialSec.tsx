"use client";
import React, { useRef } from 'react';
import Slider from "react-slick"; 
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const HomeCustomerSection = () => {

  // console.log(testimonialDataStatus, "------------testimonialData")

  const sliderRef = useRef<Slider>(null);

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
    slidesToShow: 2,
    slidesToScroll: 1,
    arrows: true,
    dots: false,
    speed: 300,
    infinite: true,
    autoplaySpeed: 5000,
    // autoplay: true,
    centerMode: true,
    centerPadding: '0px',
    prevArrow: <PrevArrow onClick={() => { }} />,
    nextArrow: <NextArrow onClick={() => { }} />,
    responsive: [
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <section className="HomeTestiMainSec container_">
        <h3 className="main-heading mb-8" style={{textTransform:'uppercase'}}>TestimonialS</h3>
        <div className="HomeTestiMainSecInner mb-12">
          <Slider {...settings} className="HomeTestiMainSec">
            <div className='TestiCardsMain'>
              <div className="TestiCards bg-[#ece9e4] py-4 px-6">
                <img src="img/left-quote.png" className='w-[38px] mb-4' alt="" />
                <p className="text-[#343434]">
                  For the past 10 years, we have been using Charminar sheets in all our sheds. 
                  The reason for our continued usage of Charminar sheets is the exceptional 
                  service they provide. In terms of quality, it surpasses all others in the market.
                </p>
                <img src="img/right-quote.png" className='w-[47px] mt-8 ml-auto' alt="" />
              </div>
              <div className="TestiHomeProfile flex gap-5 items-center mt-5">
                  <span className='w-[80px] h-[80px] rounded-[100%] flex justify-center items-center bg-[#ece9e4]'><img src="img/video-profile-img1.png" className='w-full object-cover object-center' /></span>
                  <div>
                    <h2 className='text-[#363636] lg:text-[23px] text-[17px]'>Maninder Singh</h2>
                    <p className='text-[#898989] lg:text-[16px] text-[14px]'>Company name</p>
                  </div>
              </div>  
            </div>
            <div className='TestiCardsMain'>
              <div className="TestiCards bg-[#ece9e4] py-4 px-6">
                <img src="img/left-quote.png" className='w-[38px] mb-4' alt="" />
                <p className="text-[#343434]">
                  For the past 10 years, we have been using Charminar sheets in all our sheds. 
                  The reason for our continued usage of Charminar sheets is the exceptional 
                  service they provide. In terms of quality, it surpasses all others in the market.
                </p>
                <img src="img/right-quote.png" className='w-[47px] mt-8 ml-auto' alt="" />
              </div>
              <div className="TestiHomeProfile flex gap-5 items-center mt-5">
                  <span className='w-[80px] h-[80px] rounded-[100%] flex justify-center items-center bg-[#ece9e4]'><img src="img/video-profile-img2.png" className='w-full object-cover object-center' /></span>
                  <div>
                    <h2 className='text-[#363636] lg:text-[23px] text-[17px]'>Maninder Singh</h2>
                    <p className='text-[#898989] lg:text-[16px] text-[14px]'>Company name</p>
                  </div>
              </div>  
            </div>
          </Slider>
        </div>
    </section>
  );
};

export default HomeCustomerSection;