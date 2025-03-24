"use client";
import React from "react";

interface IPropsLifeBanner {
  heading ?: string,
  description ?: string,
  desktopImg ?: string,
  mobileImg ?: string,
  status ?: number
}

const AboutBanner = ({heading,description,desktopImg,mobileImg,status} : IPropsLifeBanner) => {
  // console.log(lifeBanner, "--------aboutBannerData");
  if(!status){
    return null;
  }
  return (
    <section className="home-banner-main about-us-banner">
      <div className="home-banner-inner">
        <div className="home-banner-slide">
          <img
            src={desktopImg}
            alt="Banner"
            className="about-us-desktop-banner xs:hidden"
          />
          <img
            src={mobileImg}
            alt="Banner"
            className="about-us-mobile-banner xs:block xs:h-full xs:w-full md:hidden lg:hidden"
          />
          <div className="banner-slide-content">
            <h1 className="w-full text-center">{heading}</h1>
            <p className="text-white text-[24px] lg:mx-[10%] text-center" dangerouslySetInnerHTML={{__html : description || ""}} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutBanner;
