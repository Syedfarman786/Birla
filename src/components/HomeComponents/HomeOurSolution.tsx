"use client";
import React, { useRef, useState } from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Products } from '@/services/types/homePageTypes';
import Link from 'next/link';

interface IPropsHomeProduct {
  homeProductsData?: Products[],
}

const HomeOurSolution = ({ homeProductsData }: IPropsHomeProduct) => {
  const sliderRef = useRef<Slider>(null);
  const [activeSlide, setActiveSlide] = useState(0);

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
    slidesToShow: 5,
    slidesToScroll: 1,
    centerMode: true,
    arrows: true,
    dots: false,
    speed: 300,
    centerPadding: '0px',
    infinite: true,
    autoplaySpeed: 5000,
    // autoplay: true,
    prevArrow: <PrevArrow onClick={() => { }} />,
    nextArrow: <NextArrow onClick={() => { }} />,
    beforeChange: (current: number, next: number) => setActiveSlide(next),
    responsive: [
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <section id="home-our-solution-sec" className="home-page-slick-center-mode-slider HomeProductSec bg-[#F9F9F9] pt-12">
      <div className="our-solution-secHome">
        <div className="container_ pb-10">
          <h2 className={`main-heading`}>Products</h2>
          <Slider ref={sliderRef} {...settings} className="center-mode-slick-slider solution-slider-mode-slider">
            {homeProductsData?.map((product, index) => {
              return (
                <Link href={product.externalLink ? `${product.externalLink}` : `/${product.slug}`} passHref key={index}>
                  <div
                    className={`our-solution-cards ${index === activeSlide
                      ? 'center-slide'
                      : index === (activeSlide + 1) % homeProductsData.length
                        ? 'adjacent-slide move-left'
                        : index === (activeSlide - 1 + homeProductsData.length) % homeProductsData.length
                          ? 'adjacent-slide move-right'
                          : 'slides'
                      }`}
                  >
                    <img src={product.thumbnail} alt={product.title} />
                    <div>
                      <h6>{product.title}</h6>
                      <p>{product.shortDescription}</p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default HomeOurSolution;