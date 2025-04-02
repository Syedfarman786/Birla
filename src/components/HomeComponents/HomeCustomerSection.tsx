"use client";
import React, { useRef } from 'react';
import Slider from "react-slick"; // Import react-slick
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { CategoryTestimonials } from '@/services/types/categoryPageType';
import { Testimonials } from '@/services/types/lifeBirlaNuPageType';

interface IPropsTestimonial {
  testimonialData?: Testimonials[],
  testimonialDataStatus?: string
  categoryData?: CategoryTestimonials;
  type?: boolean
  testimonialDataHeading ?: string
}

const HomeCustomerSection = ({ testimonialData, testimonialDataStatus, categoryData, testimonialDataHeading, type = false }: IPropsTestimonial) => {
  const sliderRef = useRef<Slider>(null);

  // console.log(testimonialDataHeading, type, "---------testimonialData");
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
    autoplay: true,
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
  const showData = type ? testimonialData && testimonialData?.length > 1 : categoryData?.testimonials && categoryData?.testimonials?.length > 1;
  const status = parseInt(testimonialDataStatus || "");
  if (!status) return null;

  return (
    <section className="customer-sec-main my-[5%]">
      <div className="container_">
        <h2 className="main-heading mb-10">{type ? testimonialDataHeading : categoryData?.heading}</h2>
        {showData ? (
          <Slider ref={sliderRef} {...settings} className="customer-sec-inner customer-slider HomeTestiMainSec">

            {/* {categoryData?.testimonials.map((item, index) => { */}
            {(type ? testimonialData : categoryData?.testimonials)?.map((item, index) => {
              // console.log(item, "-------------item")
              return (
                <div className="customer-left-sec" key={index}>
                  {item.type === "video" ? (
                    <iframe
                      width="100%"
                      height="315"
                      src={item.video}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <div className="TestiCards bg-[#ece9e4] py-4 px-6">
                      <img src="img/left-quote.png" className='w-[38px] mb-4' alt="" />
                      <p className="text-[#343434] min-h-[200px]">
                        {item.video}
                      </p>
                      <img src="img/right-quote.png" className='w-[47px] mt-8 ml-auto' alt="" />
                    </div>
                  )}
                  <div className="customer-profile-sec">
                    <span className='w-[50px] h-[50px] d-block rounded-[100%]'><img src={item.image} alt="Profile 1" className='rounded-[100%]' /></span>
                    <div>
                      <h6>{item.name}</h6>
                      <p>{item.designation}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </Slider>
        ) : (
          <div className='flex items-center justify-center'>
            {(type ? testimonialData : categoryData?.testimonials)?.map((item, index) => {
              return (
                <div className="customer-left-sec" key={index}>
                  {item.type === "video" ? (
                    <iframe
                      width="100%"
                      height="315"
                      src={item.video}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <div className="TestiCards bg-[#ece9e4] py-4 px-6">
                      <img src="img/left-quote.png" className='w-[38px] mb-4' alt="" />
                      <p className="text-[#343434]">
                        {item.video}
                      </p>
                      <img src="img/right-quote.png" className='w-[47px] mt-8 ml-auto' alt="" />
                    </div>
                  )}
                  <div className="customer-profile-sec">
                    <span><img src={item.image} alt="Profile 1" /></span>
                    <div>
                      <h6>{item.name}</h6>
                      <p>{item.designation}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
        {/* <Slider ref={sliderRef} {...settings} className="customer-sec-inner customer-slider">

          {testimonialData?.testimonials.map((item, index) => {
            return (
              <div className="customer-left-sec" key={index}>
                <iframe
                  width="100%"
                  height="315"
                  src={item.video}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
                <div className="customer-profile-sec">
                  <span><img src={item.image} alt="Profile 1" /></span>
                  <div>
                    <h6>{item.name}</h6>
                    <p>{item.designation}</p>
                  </div>
                </div>
              </div>
            )
          })} */}
        {/* <div className="customer-left-sec">
            <iframe
              width="100%"
              height="315"
              src="https://www.youtube.com/embed/hjB8K3x03HI"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            <div className="customer-profile-sec">
              <span><img src="img/video-profile-img2.png" alt="Profile 1" /></span>
              <div>
                <h6>A. Jagan Mohan Reddy</h6>
                <p>Sneha Farms Pvt. Ltd.</p>
              </div>
            </div>
          </div>
          <div className="customer-left-sec">
            <iframe
              width="100%"
              height="315"
              src="https://www.youtube.com/embed/m05MY8zvYV0"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            <div className="customer-profile-sec">
              <span><img src="img/video-profile-img1.png" alt="Profile 2" /></span>
              <div>
                <h6>Prateek Deshmukh</h6>
                <p>Prashanth Deshmukh Associates</p>
              </div>
            </div>
          </div>
          <div className="customer-left-sec">
            <iframe
              width="100%"
              height="315"
              src="https://www.youtube.com/embed/hjB8K3x03HI"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            <div className="customer-profile-sec">
              <span><img src="img/video-profile-img2.png" alt="Profile 3" /></span>
              <div>
                <h6>A. Jagan Mohan Reddy</h6>
                <p>Sneha Farms Pvt. Ltd.</p>
              </div>
            </div>
          </div>
          <div className="customer-left-sec">
            <iframe
              width="100%"
              height="315"
              src="https://www.youtube.com/embed/m05MY8zvYV0"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            <div className="customer-profile-sec">
              <span><img src="img/video-profile-img1.png" alt="Profile 4" /></span>
              <div>
                <h6>Prateek Deshmukh</h6>
                <p>Prashanth Deshmukh Associates</p>
              </div>
            </div>
          </div> */}
        {/* </Slider> */}
      </div>
    </section>
  );
};

export default HomeCustomerSection;