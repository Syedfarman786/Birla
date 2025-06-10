"use client";
import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { SubCategoryData } from "@/services/types/subCategoryPageType";
import { ProductAndCategoryResponse } from "@/services/types/ProductCardType";
import Link from "next/link";

interface IPropsProduct {
  isParent?: boolean;
  productData?: ProductAndCategoryResponse;
  backTitle?: string | null;
  backLink?: string | null;
}

const ProductCard = ({
  isParent,
  productData,
  backTitle,
  backLink,
}: IPropsProduct) => {
  // const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      // Ensures this code runs only on the client side
      const handleResize = () => setIsMobile(window.innerWidth <= 768);

      // Set the initial state based on window size
      setIsMobile(window.innerWidth <= 768);

      // Add resize event listener
      window.addEventListener("resize", handleResize);

      // Cleanup the event listener on component unmount
      return () => window.removeEventListener("resize", handleResize);
    }
  }, []);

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

  const settings = {
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    speed: 300,
    arrows: true,
    dots: false,
    prevArrow: <PrevArrow onClick={() => {}} />,
    nextArrow: <NextArrow onClick={() => {}} />,
  };

  if (!productData?.productAndCategory.length) return null;

  return (
    <section className="about-page-center-mode-slider-sec productListings charminar-slider-sec mb-20">
      <div className="charminar-slider-sec-main">
        <div className="container_">
          <p className="pagination-content">{productData?.description}</p>
          <div className="sub-category-card-listing">
            {isMobile ? (
              <Slider {...settings}>
                {productData?.productAndCategory.map((item, index) => {
                  return (
                    <div
                      className="our-solution-card w-[100%] sm:w-[100%] md:w-[45%] lg:w-[30%]"
                      key={index}
                    >
                      <img src={item.thumbnail} />
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.shortDescription}</p>
                        <Link href="#" className="main-btn">
                          Enquire now
                        </Link>
                      </div>
                    </div>
                  );
                })}
                {/* <div className="our-solution-card w-[100%] sm:w-[100%] md:w-[45%] lg:w-[30%]">
                                    <img src="img/sub-category-img.png" />
                                    <div>
                                        <h3>Lorem ipsum doler sit amet  is
                                            simply dummy text</h3>
                                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been...</p>
                                        <a href="#" className="main-btn">Enquire now</a>
                                    </div>
                                </div>
                                <div className="our-solution-card w-[100%] sm:w-[100%] md:w-[45%] lg:w-[30%]">
                                    <img src="img/sub-category-img.png" />
                                    <div>
                                        <h3>Lorem ipsum doler sit amet  is
                                            simply dummy text</h3>
                                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been...</p>
                                        <a href="#" className="main-btn">Enquire now</a>
                                    </div>
                                </div> */}
              </Slider>
            ) : (
              <div
                id="solution-slider-mode-slider3"
                className="flex flex-wrap md:gap-x-[10%] lg:gap-x-[5%] gap-y-[48px]"
              >
                {productData?.productAndCategory.map((item, index) => {
                  return (
                    <div
                      className="our-solution-card w-[100%] sm:w-[100%] md:w-[45%] lg:w-[30%]"
                      key={index}
                    >
                      <img src={item.thumbnail} />
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.shortDescription}</p>
                        {item.template === "product" && (
                          <Link href={`/${item.slug}`} className="main-btn">
                            Enquire now
                          </Link>
                        )}

                        {item.template === "subcategory" && (
                          <Link
                            href={`${productData.slug}/${item.slug}`}
                            className="main-btn"
                          >
                            Enquire now
                          </Link>
                        )}

                        {item.template === "childcategory" && (
                          <Link
                            href={`${productData.slug}/${item.slug}`}
                            className="main-btn"
                          >
                            Enquire now
                          </Link>
                        )}
                      </div>
                    </div>
                  );
                })}
                {/* <div className="our-solution-card w-[100%] sm:w-[100%] md:w-[45%] lg:w-[30%]">
                                    <img src="img/sub-category-img.png" />
                                    <div>
                                        <h3>Lorem ipsum doler sit amet  is
                                            simply dummy text</h3>
                                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been...</p>
                                        <a href="#" className="main-btn">Enquire now</a>
                                    </div>
                                </div>
                                <div className="our-solution-card w-[100%] sm:w-[100%] md:w-[45%] lg:w-[30%]">
                                    <img src="img/sub-category-img.png" />
                                    <div>
                                        <h3>Lorem ipsum doler sit amet  is
                                            simply dummy text</h3>
                                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been...</p>
                                        <a href="#" className="main-btn">Enquire now</a>
                                    </div>
                                </div>
                                <div className="our-solution-card w-[100%] sm:w-[100%] md:w-[45%] lg:w-[30%]">
                                    <img src="img/sub-category-img.png" />
                                    <div>
                                        <h3>Lorem ipsum doler sit amet  is
                                            simply dummy text</h3>
                                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been...</p>
                                        <a href="#" className="main-btn">Enquire now</a>
                                    </div>
                                </div>
                                <div className="our-solution-card w-[100%] sm:w-[100%] md:w-[45%] lg:w-[30%]">
                                    <img src="img/sub-category-img.png" />
                                    <div>
                                        <h3>Lorem ipsum doler sit amet  is
                                            simply dummy text</h3>
                                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been...</p>
                                        <a href="#" className="main-btn">Enquire now</a>
                                    </div>
                                </div>
                                <div className="our-solution-card w-[100%] sm:w-[100%] md:w-[45%] lg:w-[30%]">
                                    <img src="img/sub-category-img.png" />
                                    <div>
                                        <h3>Lorem ipsum doler sit amet  is
                                            simply dummy text</h3>
                                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been...</p>
                                        <a href="#" className="main-btn">Enquire now</a>
                                    </div>
                                </div>
                                <div className="our-solution-card w-[100%] sm:w-[100%] md:w-[45%] lg:w-[30%]">
                                    <img src="img/sub-category-img.png" />
                                    <div>
                                        <h3>Lorem ipsum doler sit amet  is
                                            simply dummy text</h3>
                                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been...</p>
                                        <a href="#" className="main-btn">Enquire now</a>
                                    </div>
                                </div> */}
              </div>
            )}
          </div>

          {!isParent && (
            <Link
              href={`/${backLink}`}
              className="main-btn product-detail-main-btn"
            >
              Return to {backTitle}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProductCard;
