"use client";
import React, { useEffect, useRef, useState } from "react";
import Slider from "react-slick"; // Import react-slick
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Banner } from "@/services/types/homePageTypes";
import Link from "next/link";

interface IPropsHomeBanner {
  homeBannerData?: Banner[]
  type?: string
}

const HomeBanner = ({ homeBannerData, type }: IPropsHomeBanner) => {
  const sliderRef = useRef<Slider>(null);

  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const handleResize = () => setIsMobile(window.innerWidth <= 768);

      setIsMobile(window.innerWidth <= 768);

      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, [])

  const settings = {
    // autoplay: true,
    autoplaySpeed: 2500,
    arrows: false,
    dots: false,
  };

  return (
    <section className="home-banner-main HomePageBanner">
      <Slider ref={sliderRef} {...settings} className="banner-slider">
        {homeBannerData?.map((item, index) => {
          return (
            <div className="home-banner-slide" key={index}>
              {isMobile ? (
                <img src={item.mobileBannerImage} alt="" />
              ) : (
                <img src={item.bannerImage} alt="" />
              )}
              <div className={`${type === "About" ? "" : "container_"} banner-slide-content`} id={`${type === "About" ? "about-slider-content" : ""}`}>
                {type === "About" ? (
                  <h1 className={`${type === "About" ? "lg:mr-10 xs:text-[37px] text-center text-white" : "text-left"}`}>{item?.title}</h1>
                ) : (
                  <p className="!text-3xl">{item?.title}</p>
                )}
                <h1 className={`${type === "About" ? "text-center text-white" : "text-left"}`}>{item?.description}</h1>
                {item.buttonName && (
                  <div className="home-banner-btn-main">
                    <Link href={item.buttonUrl} className="main-btn">
                      {item?.buttonName}
                    </Link>
                  </div>
                )}
              </div>
            </div>
          )
        })}
        {/* Slide 2 */}
        {/* <div className="home-banner-slide">
          <img src="/img/home-banner.png" alt="" />
          <div className="banner-slide-content container_">
            <p>Innovative solutions to build spaces for a</p>
            <h1>better tomorrow</h1>
            <div className="home-banner-btn-main">
              <a href="#" className="main-btn">
                Read more
              </a>
            </div>
          </div>
        </div> */}
      </Slider>

      {/* Navigation Icons */}
      <div className="home-banner-slider-navs">
        <div className="slider-left-btn" onClick={() => sliderRef.current?.slickPrev()}>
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
              fill="#fff"
            />
          </svg>
        </div>
        <div className="slider-right-btn" onClick={() => sliderRef.current?.slickNext()}>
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
                fill="#fff"
              />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default HomeBanner;

