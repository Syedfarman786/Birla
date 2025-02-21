"use client";
import React, {useRef} from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css"

const Banner = () => {
   const sliderRef = useRef<Slider>(null);
   const settings = {
      slidesToShow :1,
      slidesToScroll :1,
      // autoplay:true,
      autoplaySpeed:2500,
      dots:false,
      inifinite:true
   }
   return (
      <section className="home-banner-main roofing-solution-banner">
            <div className="home-banner-inner banner-slider">
            <Slider ref={sliderRef} {...settings}>
                  <div className="home-banner-slide">
                     <img src="/img/category-banner.png"/>
                     <div className="banner-slide-content">
                        <h1>Pipes & Fittings</h1>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
                     </div>
                  </div>
                  <div className="home-banner-slide">
                     <img src="/img/category-banner.png" />
                     <div className="banner-slide-content">
                        <h1>Roofing Solutions</h1>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
                     </div>
                  </div>
            </Slider>
            </div>
            <div className="home-banner-slider-navs">
               <div className="slider-left-btn" onClick={() => sliderRef.current?.slickPrev()}>
                  <svg id="noun-arrow-3134195" xmlns="http://www.w3.org/2000/svg" width="12" height="22.703" viewBox="0 0 12 22.703">
                  <path id="Path_1" data-name="Path 1" d="M35.32,22.445a.644.644,0,0,1-.454.191.622.622,0,0,1-.454-.191l-10.7-10.7a.638.638,0,0,1,0-.907l10.7-10.7a.642.642,0,1,1,.907.907L25.074,11.292,35.32,21.538a.64.64,0,0,1,0,.907Z" transform="translate(-23.523 0.067)" fill="#fff"/>
                  </svg>
               </div>
               <div className="slider-right-btn" onClick={() => sliderRef.current?.slickNext()}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="22.703" viewBox="0 0 12 22.703">
                  <g id="noun-arrow-3134195" transform="translate(-23.523 0.067)">
                     <path id="Path_1" data-name="Path 1" d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z" transform="translate(0 0)" fill="#fff"/>
                  </g>
                  </svg>
               </div>
            </div>
         <a href="#" className="roofing-banner-logo"><img src="/img/roofing-banner-logo.png" alt="Roofing Solution Banner"/></a>
      </section>
   );
};

export default Banner;
