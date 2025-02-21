"use client";
import React from "react";

const Banner = () => {

   return (
      <section className="home-banner-main roofing-solution-banner">
            <div className="home-banner-inner banner-slider">
                <div className="home-banner-slide">
                    <img src="/img/roofing-solution-banner.png"/>
                    <div className="banner-slide-content">
                    <h1>CPVC Pipes and Fittings</h1>
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
                    </div>
                </div>
            </div>
         <a href="#" className="roofing-banner-logo"><img src="/img/roofing-banner-logo.png" alt="Roofing Solution Banner"/></a>
      </section>
   );
};

export default Banner;
