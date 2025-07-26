import React, { useRef, useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Link from "next/link";
import PopupForm from "../CategoryComponent/PopUpForm";

interface IPropsProductIntroSection {
  thumbnail: string;
  title: string;
  description: string;
  shortDescription: string;
  label: string;
  thickness: string;
  sku: string;
  standardSpecification: string;
  areaOfUsage: string;
  images: string[];
  sizeDetails: string | null;
  standardSpecificationDetails: string | null;
  areaOfUsageDetails: string | null;
  brochure?: string | null;
  technicalDataSheet?: string | null;
  externalButtonName?: string | null;
  externalButtonLink?: string | null;
}

const ProductDetailSlider = ({
  thumbnail,
  title,
  description,
  shortDescription,
  label,
  thickness,
  sku,
  standardSpecification,
  areaOfUsage,
  images,
  sizeDetails,
  standardSpecificationDetails,
  areaOfUsageDetails,
  brochure,
  technicalDataSheet,
  externalButtonName,
  externalButtonLink,
}: IPropsProductIntroSection) => {
  // Create a ref for the slider
  const mainSliderRef = useRef<Slider>(null);
  const thumbnailSliderRef = useRef<Slider>(null);
  const [mainSlider, setMainSlider] = useState<Slider>();
  const [thumbnailSlider, setThumbnailSlider] = useState<Slider>();

  useEffect(() => {
    if (mainSliderRef.current && thumbnailSliderRef.current) {
      setMainSlider(mainSliderRef.current);
      setThumbnailSlider(thumbnailSliderRef.current);
    }
  }, []);

  // Slider settings for react-slick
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

  const mainSliderSettings = {
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    arrows: true,
    speed: 300,
    autoplaySpeed: 5000,
    prevArrow: <PrevArrow onClick={() => {}} />,
    nextArrow: <NextArrow onClick={() => {}} />,
    infinite: true,
    dots: false,
    asNavFor: thumbnailSlider,
  };

  const isSliderNeeded = images.length >= 4;

  const thumbnailSliderSettings = {
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: false,
    arrows: false,
    infinite: isSliderNeeded,
    speed: 300,
    autoplaySpeed: 5000,
    dots: false,
    focusOnSelect: true,
    asNavFor: mainSlider,
  };

  return (
    <>
      <div className="productDetailSliderMain">
        <div className="productDetailSlider container_">
          <div className="productSlidercontainer">
            {/* main slider */}
            <div className="productSliderMain">
              {images.length > 1 ? (
                <Slider
                  ref={mainSliderRef}
                  {...mainSliderSettings}
                  className="topSlider"
                >
                  {/* <div><img src="/img/cement-sheet1.png" alt="" /></div>
                          <div><img src="/img/cement-sheet2.png" alt="" /></div>
                          <div><img src="/img/cement-sheet3.png" alt="" /></div> */}
                  {images.length > 0 ? (
                    images.map((item, index) => (
                      <div key={index}>
                        <img src={item} />
                      </div>
                    ))
                  ) : (
                    <div key={0}>
                      <img src={thumbnail} />
                    </div>
                  )}
                </Slider>
              ) : (
                <div className="productTopSec">
                  <img src={thumbnail} alt="" className="productTopSecImg" />
                </div>
              )}
            </div>
            {/* thumbnail slider */}
            <div
              className={`productSliderThumbnail ${
                images.length < 4 ? "disable-slider-transform" : ""
              }`}
            >
              {images.length > 0 ? (
                <Slider
                  ref={thumbnailSliderRef}
                  {...thumbnailSliderSettings}
                  className="bottomSlider"
                >
                  {/* <div className="thumb"><img src="/img/cement-sheet1.png" alt="" /></div>
                          <div className="thumb"><img src="/img/cement-sheet2.png" alt="" /></div>
                          <div className="thumb"><img src="/img/cement-sheet3.png" alt="" /></div> */}
                  {images.length > 0 &&
                    images.map((item, index) => (
                      <div key={index}>
                        <img src={item} alt={`Image ${index}`} />
                      </div>
                    ))}
                </Slider>
              ) : (
                <div className="thumb ThubnailSliderImage productBottomSec single-thumb-img">
                  <img src={thumbnail} alt="" />
                </div>
              )}
            </div>
          </div>
          <div className="productDetailsMain">
            <h1>{title}</h1>
            <h5
              style={{
                fontSize: "22px",
                marginTop: "11px",
                color: "#805e4b",
              }}
            >
              {label}
            </h5>
            <div
              dangerouslySetInnerHTML={{ __html: shortDescription || "" }}
              className="text-[#6d6d6d] text-[17px] lg:w-[80%] w-full forBorder"
              style={{
                borderBottom: "1px dashed #ccc",
                paddingBottom: "25px",
                marginBottom: "25px",
              }}
            />

            {/* <h5>{shortDescription}</h5> */}
            {/* <p>{description}</p> */}

            <div>
              {sizeDetails && (
                <div
                  dangerouslySetInnerHTML={{
                    __html: sizeDetails || "",
                  }}
                  className="text-[#6d6d6d] text-[17px] lg:w-[80%] w-full forBorder"
                />
              )}

              {standardSpecificationDetails && (
                <div
                  dangerouslySetInnerHTML={{
                    __html: standardSpecificationDetails || "",
                  }}
                  className="text-[#6d6d6d] text-[17px] lg:w-[80%] w-full forBorder"
                />
              )}

              {areaOfUsageDetails && (
                <div
                  dangerouslySetInnerHTML={{
                    __html: areaOfUsageDetails || "",
                  }}
                  className="text-[#6d6d6d] text-[17px] lg:w-[80%] w-full forBorder"
                />
              )}
            </div>

            <div className="btn active enquire-btn-for-mobile hidden">
              Enquire now
            </div>

            {/* <div dangerouslySetInnerHTML={{ __html: sizeDetails || "" }} />
            <div
              dangerouslySetInnerHTML={{
                __html: standardSpecificationDetails || "",
              }}
            />
            <div
              dangerouslySetInnerHTML={{ __html: areaOfUsageDetails || "" }}
            /> */}

            {/* <h5 className="top-dotted-border">{label}</h5> */}
            {/* <h5 style={{ fontSize: "22px" }} className="top-dotted-border">
              Sizes available/SKU's available
            </h5>
            <div className="points">
              <h3 style={{ fontSize: "21px" }}>Thickness</h3>
              <p style={{ fontSize: "21px" }}>{thickness || "6 mm"}</p>
            </div>
            <div className="points">
              <h3>SKU</h3>
              <p>{sku || "1.5, 1.75, 2, 2.5"}</p>
            </div>
            <h5
              className="top-dotted-border"
              style={{ fontSize: "22px!important" }}
            >
              Standards and Specifications
            </h5>
            <p>{standardSpecification || "IS 459:1992"}</p>
            <h5
              className="top-dotted-border"
              style={{ fontSize: "22px!important" }}
            >
              Areas of usage/application
            </h5>
            <p>{areaOfUsage || "Home, factory, Bus stop, Warehouse, Gain"}</p> */}

            <div className="ProductDetailBtn">
              {/* <div className="btn active enquire-btn-for-desktop">
                Enquire now
              </div> */}
              <PopupForm
                options={["General", "Support", "Sales", "Feedback"]}
                isDetail={true}
              />
              {brochure && (
                <Link href={brochure} target="_blank">
                  <div className="btn">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="22.543"
                      height="24.146"
                      viewBox="0 0 22.543 24.146"
                    >
                      <g
                        id="noun-download-7301728"
                        transform="translate(-6.246 -3.137)"
                      >
                        <path
                          id="Path_96"
                          data-name="Path 96"
                          d="M17.517,3.137a.806.806,0,0,0-.8.8V18.9l-6.68-6.675A.8.8,0,0,0,8.9,13.364l8.045,8.052h0a.8.8,0,0,0,1.141,0v0l8.052-8.05h0A.8.8,0,0,0,25,12.229L18.325,18.9V3.939a.806.806,0,0,0-.808-.8ZM7.053,16.821a.806.806,0,0,0-.805.805h0l0,7.245a2.424,2.424,0,0,0,2.413,2.412H26.377a2.422,2.422,0,0,0,2.412-2.412V17.626a.805.805,0,0,0-1.61,0v7.245a.786.786,0,0,1-.8.808H8.661a.786.786,0,0,1-.8-.808l0-7.245h0a.8.8,0,0,0-.805-.805Z"
                          fill="#6d6d6d"
                        />
                      </g>
                    </svg>
                    Brochure
                  </div>
                </Link>
              )}

              {technicalDataSheet && (
                <Link href={technicalDataSheet} target="_blank">
                  <div className="btn">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="22.543"
                      height="24.146"
                      viewBox="0 0 22.543 24.146"
                    >
                      <g
                        id="noun-download-7301728"
                        transform="translate(-6.246 -3.137)"
                      >
                        <path
                          id="Path_96"
                          data-name="Path 96"
                          d="M17.517,3.137a.806.806,0,0,0-.8.8V18.9l-6.68-6.675A.8.8,0,0,0,8.9,13.364l8.045,8.052h0a.8.8,0,0,0,1.141,0v0l8.052-8.05h0A.8.8,0,0,0,25,12.229L18.325,18.9V3.939a.806.806,0,0,0-.808-.8ZM7.053,16.821a.806.806,0,0,0-.805.805h0l0,7.245a2.424,2.424,0,0,0,2.413,2.412H26.377a2.422,2.422,0,0,0,2.412-2.412V17.626a.805.805,0,0,0-1.61,0v7.245a.786.786,0,0,1-.8.808H8.661a.786.786,0,0,1-.8-.808l0-7.245h0a.8.8,0,0,0-.805-.805Z"
                          fill="#6d6d6d"
                        />
                      </g>
                    </svg>
                    Technical Data Sheet
                  </div>
                </Link>
              )}

              {externalButtonName && externalButtonLink && (
                <Link href={externalButtonLink} target="_blank">
                  <div className="btn">{externalButtonName}</div>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetailSlider;
