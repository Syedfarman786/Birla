"use client";
import { CSR } from "@/services/types/homePageTypes";
import React from "react";
import { useInView } from "react-intersection-observer";

interface IPropsHomeBuilding {
  homeBuildingData ?: CSR
}

const HomeBuilding = ({homeBuildingData} : IPropsHomeBuilding) => {


  const { ref: headingRef, inView: isHeadingInView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const { ref: paragraphRef, inView: isParagraphInView } = useInView({
    threshold: 0.4,
    triggerOnce: true,
  });

  if (!homeBuildingData?.status) return null;

  return (
    <section className="home-banner-main home-building-sec" id="csr-sec">
      <div className="container_">
        <h2 className="main-heading" style={{textTransform : "unset"}}>
          {homeBuildingData?.heading}
        </h2>
        <div className="home-banner-inner banner-slider">
          <div className="home-banner-slide">
            <img src={homeBuildingData?.image} alt="" />
            <div className="banner-slide-content">
              <p>
                {homeBuildingData?.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeBuilding;
