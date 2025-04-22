"use client";
import { CSR } from "@/services/types/homePageTypes";
import Link from "next/link";
import React from "react";

interface IPropsHomeBuilding {
  homeBuildingData?: CSR
}

const HomeBuilding = ({ homeBuildingData }: IPropsHomeBuilding) => {

  if (!homeBuildingData?.status) return null;
  const WEB_BASE_URL = process.env.NEXT_PUBLIC_WEB_BASE_URL;

  return (
    <section className="home-building-sec HomeBuildingSec" id="csr-sec">
      <div className="container_">
        <h2 className="main-heading" style={{ textTransform: "unset" }}>
          {homeBuildingData?.heading}
        </h2>
        <div className="home-banner-inner banner-slider">
          <div className="home-banner-slide">
            <Link href={`${WEB_BASE_URL}/csr`}>
              <img src={homeBuildingData?.image} alt="" />
              <div className="banner-slide-content forHomePageAlignment">
                <p>
                  {homeBuildingData?.description}
                </p>
                <div className="xs:mx-auto items-center justify-center">
                  <div className="main-btn" style={{ padding: "15px 25px" }}>
                    Learn More
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeBuilding;