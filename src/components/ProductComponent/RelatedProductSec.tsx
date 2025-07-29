"use-client";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Link from "next/link";
import { RelatedProduct } from "@/services/types/productDetailType";

interface RelatedProductDetail {
  relatedProduct: RelatedProduct;
}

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

const trimToTwoLines = (text: string, maxCharsPerLine: number = 50) => {
  const maxChars = maxCharsPerLine * 2;
  if (text.length <= maxChars) return text;
  return text.substring(0, maxChars).trim() + "...";
};

const RelatedProductSec = ({ relatedProduct }: RelatedProductDetail) => {
  const settings = {
    slidesToShow: 3,
    slidestoScroll: 1,
    autoplay: false,
    autoplaySpeed: 2500,
    infinite: true,
    arrows: true,
    prevArrow: <PrevArrow onClick={() => {}} />,
    nextArrow: <NextArrow onClick={() => {}} />,
    responsive: [
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 2,
          slidestoScroll: 1,
        },
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 1,
          slidestoScroll: 1,
        },
      },
    ],
  };

  return (
    <section className="about-page-center-mode-slider-sec charminar-slider-sec related-product-sec">
      <div className="charminar-slider-sec-main">
        <div className="container_">
          <h2 className="main-heading">
            {relatedProduct?.heading || "Related Products"}
          </h2>
          {relatedProduct.products?.length > 2 ? (
            <div
              id="solution-slider-mode-slider3"
              className="related-prod-section"
            >
              <Slider {...settings}>
                {relatedProduct.products.map((item, index) => (
                  <Link key={index} href={`/${item.slug}`}>
                    <div key={index} className="our-solution-card">
                      <img src={item.thumbnail} />
                      <div>
                        <h3 className="lg:text-[26px] mt-5">{item.title}</h3>
                        {item.label ? (
                          <p>{item.label}</p>
                        ) : (
                          item.shortDescription && (
                            <p
                              dangerouslySetInnerHTML={{
                                __html: trimToTwoLines(item.shortDescription),
                              }}
                            />
                          )
                        )}
                        {/* <a href="#" className="main-btn">
                        View Details
                      </a> */}
                        <Link
                          href={`/${item.slug}`}
                          className="main-btn hover:bg-[--red-color] hover:!text-white"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </Link>
                ))}
              </Slider>
            </div>
          ) : (
            <div
              id="solution-slider-mode-slider3"
              className="related-prod-section"
              style={{
                display: "flex",
                justifyContent: "center",
              }}
            >
              {relatedProduct.products.map((item, index) => (
                <Link
                  key={index}
                  href={`/${item.slug}`}
                  style={{ width: "33%" }}
                >
                  <div key={index} className="our-solution-card">
                    <img src={item.thumbnail} />
                    <div>
                      <h3 className="lg:text-[26px] mt-5 heightAuto">
                        {item.title}
                      </h3>
                      {item.label ? (
                        <p style={{ minHeight: "auto" }}>{item.label}</p>
                      ) : (
                        item.shortDescription && (
                          <p
                            style={{ minHeight: "auto" }}
                            dangerouslySetInnerHTML={{
                              __html: trimToTwoLines(item.shortDescription),
                            }}
                          />
                        )
                      )}
                      {/* <a href="#" className="main-btn">
                        View Details
                      </a> */}
                      <Link
                        href={`/${item.slug}`}
                        className="main-btn hover:bg-[--red-color] hover:!text-white"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* <a href="#" className="main-btn product-detail-main-btn">
            Return to Previois Page
          </a> */}
        </div>
      </div>
    </section>
  );
};

export default RelatedProductSec;
