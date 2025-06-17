import { ProductFeatures } from "@/services/types/productDetailType";
import React, { useState, useRef, useEffect } from "react";
import Slider from "react-slick";

interface IPropsProductFeature {
  feature: ProductFeatures;
}

const Features = ({ feature }: IPropsProductFeature) => {
  const sliderRef = useRef<Slider>(null);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      // Ensures this code runs only on the client side
      const handleResize = () => setIsMobile(window.innerWidth <= 768);

      // Set the initial state based on window size
      setIsMobile(window.innerWidth <= 768);

      // Add resize eventcl listener
      window.addEventListener("resize", handleResize);

      // Cleanup the event listener on component unmount
      return () => window.removeEventListener("resize", handleResize);
    }
  }, []);

  const settings = {
    slidesToShow: 1,
    slidesToScroll: 1,
    dots: false,
    speed: 300,
    autoplay: true,
    autoplaySpeed: 5000,
    infinite: true,
    prevArrow: <PrevArrow onClick={() => {}} />,
    nextArrow: <NextArrow onClick={() => {}} />,
  };

  const desktopSetting = {
    slidesToShow: 6,
    slidesToScroll: 1,
    dots: false,
    speed: 300,
    autoplay: true,
    autoplaySpeed: 5000,
    infinite: true,
    prevArrow: <PrevArrow onClick={() => {}} />,
    nextArrow: <NextArrow onClick={() => {}} />,
  };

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
    );
  }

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
    );
  }

  return (
    <section className="state-sec-main ProductDetailFeatures">
      <div className="container_">
        <h2 className="text-center uppercase" style={{ marginBottom: "60px" }}>
          {feature.heading}
        </h2>
        {/* {feature.features.length > 0 && (
          <div
            className="flex justify-center text-center features-card-sec"
            style={{ gap: "100px" }}
          >
            {feature.features.map((item: any, index) => {
              return (
                <div key={index}>
                  <img src={item.image} alt="" className="m-auto" />
                  <p>{item.title}</p>
                </div>
              );
            })}
          </div>
        )} */}

        {feature.features.length > 0 &&
          (isMobile ? (
            <Slider ref={sliderRef} {...settings} className="w-full">
              {feature.features.map((item: any, index: number) => (
                <div key={index}>
                  <img src={item.image} alt="" className="m-auto" />
                  <p>{item.title}</p>
                </div>
              ))}
            </Slider>
          ) : feature.features.length > 6 ? (
            <Slider ref={sliderRef} {...desktopSetting} className="w-full">
              {feature.features.map((item: any, index: number) => (
                <div key={index}>
                  <img src={item.image} alt="" className="m-auto" />
                  <p>{item.title}</p>
                </div>
              ))}
            </Slider>
          ) : (
            <div
              className="flex justify-center text-center features-card-sec"
              style={{ gap: "100px" }}
            >
              {feature.features.map((item: any, index: number) => (
                <div key={index}>
                  <img src={item.image} alt="" className="m-auto" />
                  <p>{item.title}</p>
                </div>
              ))}
            </div>
          ))}
      </div>
    </section>
  );
};

export default Features;
