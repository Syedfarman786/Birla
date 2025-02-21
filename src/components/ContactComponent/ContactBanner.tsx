"use client";
import { ContactBanner } from "@/services/types/contactPageType";
import React from "react";

interface IPropsContactBanner{
   contactBanner ?: ContactBanner
}

const Banner = ({contactBanner} : IPropsContactBanner ) => {

   // console.log(contactBanner, "---------contactBanner");
   if (!contactBanner?.status) return null; 
   
   return (
      <section className="home-banner-main roofing-solution-banner">
            <div className="home-banner-inner banner-slider">
            <div className="home-banner-slide">
                  <img src={contactBanner?.desktopBannerImage} />
                  <div className="banner-slide-content">
                        <h1>{contactBanner?.title}</h1>
                        <p>{contactBanner?.description}</p>
                     </div>
                  </div>
            </div>
      </section>
   );
};

export default Banner;
