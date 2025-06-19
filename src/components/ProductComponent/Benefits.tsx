import { ProductBenefits } from "@/services/types/productDetailType";
import React, { useState, useRef, useEffect } from "react";
import Slider from "react-slick";
import benefitDefImage from "/public/img/benefits-tick.png";

interface IPropsBenefitData {
  benefits: ProductBenefits;
}

const Benefits = ({ benefits }: IPropsBenefitData) => {
  // Create a ref for the slider
  const sliderRef = useRef<Slider>(null);
  // const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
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
    <section className="state-sec-main ProductDetailBenefitSec adjustMobileSlider">
      <div className="container_">
        <h2 className="text-center mb-[60px] uppercase">{benefits?.heading}</h2>
        {/* {isMobile ? ( */}

        {!isMobile ? (
          <div className="benfitDesktopMain">
            {benefits?.benefits.map((item: any, index) => (
              <div
                key={index}
                className="w-[23.2%] items-center justify-center"
              >
                <div className="gap-x-6 dektopBenfitSlider">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt=""
                      style={{ marginBottom: "0" }}
                    />
                  ) : (
                    <img
                      src={benefitDefImage.src}
                      alt=""
                      style={{ marginBottom: "0" }}
                    />
                  )}

                  <p className="h-[72px]">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <Slider ref={sliderRef} {...settings} className="w-full">
            {benefits?.benefits.map((item: any, index) => (
              <div key={index} className="w-ful items-center justify-center">
                <div className="gap-x-4 px-4">
                  {item.image ? (
                    <img src={item.image} alt="" style={{ width: "100%" }} />
                  ) : (
                    <img
                      src={benefitDefImage.src}
                      alt=""
                      className="lg:w-full w-[40%]"
                    />
                  )}
                  <p>{item.title}</p>
                </div>
              </div>
            ))}
          </Slider>
        )}

        {/* {benefits?.benefits.length > 1 ? (
          <Slider ref={sliderRef} {...settings} className="w-full">
            {benefits?.benefits.map((item: any, index) => (
              <div key={index} className="w-ful items-center justify-center">
                <div className="gap-x-4 px-4">
                  <img src={item.image} alt="" style={{ width: "100%" }} />
                  <p>{item.title}</p>
                </div>
              </div>
            ))}
          </Slider>
        ) : (
          <div
            className="w-full items-center justify-center"
            style={{ display: "flex" }}
          >
            <div
              className="gap-x-4 px-4 mobFlex"
              style={{ display: "flex", alignItems: "center", gap: "30px" }}
            >
              <img src={benefits?.benefits?.[0]?.image} alt="" />
              <p style={{ textAlign: "center" }}>
                {benefits?.benefits?.[0]?.title}
              </p>
            </div>
          </div>
        )} */}

        {/* ) : ( */}
        {/* <div className="state-sec-inner gap-y-10">
            {benefits?.benefits.map((item: any, index) => {
              return (
                <div className="flex items-center gap-x-8" key={index}>
                  <img src={item.image} alt="" className="m-auto" />
                  <p className="w-full text-left">{item.title}</p>
                </div>
              );
            })}
          </div>
        )} */}
      </div>
    </section>
  );
};

export default Benefits;
