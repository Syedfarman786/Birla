"use client";
import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { SubCategoryData } from "@/services/types/subCategoryPageType";
import { ProductAndCategoryResponse } from "@/services/types/ProductCardType";
import Link from "next/link";
import PopupForm from "../CategoryComponent/PopUpForm";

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

  const desktopSliderSettings = {
    // slidesToShow: 4,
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

  const trimToTwoLines = (text: string, maxCharsPerLine: number = 50) => {
    const maxChars = maxCharsPerLine * 2;
    if (text.length <= maxChars) return text;
    return text.substring(0, maxChars).trim() + "...";
  };

  return (
    <section className="about-page-center-mode-slider-sec productListings charminar-slider-sec mb-20">
      <div className="charminar-slider-sec-main">
        <div className="container_">
          {/* <p
            className="pagination-content"
            dangerouslySetInnerHTML={{ __html: productData?.description || "" }}
          ></p> */}
          <div className="sub-category-card-listing">
            {isMobile ? (
              productData?.productAndCategory?.length > 1 ? (
                <Slider {...settings}>
                  {productData?.productAndCategory.map((item, index) => {
                    // const getLinkHref = () => {
                    //   if (item.template === "product") return `/${item.slug}`;
                    //   if (
                    //     item.template === "subcategory" ||
                    //     item.template === "childcategory"
                    //   )
                    //     return `${productData.slug}/${item.slug}`;
                    //   return "#";
                    // };

                    const getLinkHref = () => {
                      if (item.template === "product") {
                        return `/${item.slug}`;
                      }

                      if (item.template === "subcategory") {
                        if (item?.externalLink) {
                          return item.externalLink;
                        }
                        return `${productData.slug}/${item.slug}`;
                      }

                      if (item.template === "childcategory") {
                        return `${productData.slug}/${item.slug}`;
                      }

                      return "#";
                    };

                    // const shouldLink =
                    //   !isParent &&
                    //   (item.template === "product" ||
                    //     item.template === "subcategory" ||
                    //     item.template === "childcategory");

                    const shouldLink =
                      item.template === "product" ||
                      item.template === "subcategory" ||
                      item.template === "childcategory";

                    const linkHref = getLinkHref();

                    return shouldLink ? (
                      <Link
                        href={linkHref}
                        target={
                          item.template === "subcategory" && item?.externalLink
                            ? "_blank"
                            : "_self"
                        }
                        key={index}
                        className="block"
                      >
                        <div className="our-solution-card change-product-card-color w-[100%] cursor-pointer">
                          <img src={item.thumbnail} />
                          <div>
                            <h3>{item.title}</h3>

                            {item.label ? (
                              <p>{item.label}</p>
                            ) : (
                              item.shortDescription && (
                                <p
                                  dangerouslySetInnerHTML={{
                                    __html: trimToTwoLines(
                                      item.shortDescription
                                    ),
                                  }}
                                />
                              )
                            )}

                            {/* Button styled span, inside full clickable link */}
                            <Link
                              className="main-btn hover:bg-[--red-color] hover:!text-white"
                              href={linkHref}
                            >
                              {item?.externalLink
                                ? `Explore More`
                                : `View Details`}
                            </Link>
                          </div>
                        </div>
                      </Link>
                    ) : (
                      <div
                        className="our-solution-card change-product-card-color w-[100%]"
                        key={index}
                      >
                        <img src={item.thumbnail} />
                        <div>
                          <h3>{item.title}</h3>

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
                        </div>
                      </div>
                    );
                  })}
                </Slider>
              ) : (
                <div className="our-solution-card change-product-card-color w-[100%]">
                  <img src={productData?.productAndCategory?.[0]?.thumbnail} />
                  <div>
                    <h3>{productData?.productAndCategory?.[0]?.title}</h3>

                    {/* {productData?.productAndCategory?.[0]?.shortDescription && (
                      <p>
                        {trimToTwoLines(
                          productData.productAndCategory[0].shortDescription
                        )}
                      </p>
                    )} */}

                    {productData?.productAndCategory?.[0]?.label ? (
                      <p>{productData.productAndCategory[0].label}</p>
                    ) : (
                      productData?.productAndCategory?.[0]
                        ?.shortDescription && (
                        <p
                          dangerouslySetInnerHTML={{
                            __html: trimToTwoLines(
                              productData.productAndCategory[0].shortDescription
                            ),
                          }}
                        />
                      )
                    )}

                    {!isParent && (
                      <>
                        {productData?.productAndCategory[0]?.template ===
                          "product" && (
                          <Link
                            href={`/${productData?.productAndCategory[0]?.slug}`}
                            className="main-btn hover:bg-[--red-color] hover:!text-white"
                          >
                            View Details
                          </Link>
                        )}

                        {productData?.productAndCategory[0]?.template ===
                          "subcategory" && (
                          <Link
                            href={`${productData.slug}/${productData?.productAndCategory[0]?.slug}`}
                            className="main-btn hover:bg-[--red-color] hover:!text-white"
                          >
                            {productData?.productAndCategory[0]?.externalLink
                              ? `Explore More`
                              : `View Details`}
                          </Link>
                        )}

                        {productData?.productAndCategory[0]?.template ===
                          "childcategory" && (
                          <Link
                            href={`${productData.slug}/${productData?.productAndCategory[0]?.slug}`}
                            className="main-btn hover:bg-[--red-color] hover:!text-white"
                          >
                            View Details
                          </Link>
                        )}
                      </>
                    )}
                  </div>
                </div>
              )
            ) : (
              <div
                id="solution-slider-mode-slider3"
                className="forCategoyFullWidth"
              >
                {isParent ? (
                  // productData?.productAndCategory.length > 4 ? (
                  //   <Slider {...desktopSliderSettings}>
                  //     {productData.productAndCategory.map((item, index) => (
                  //       <div
                  //         className="change-product-card-color our-solution-card w-[100%]"
                  //         key={index}
                  //       >
                  //         <img src={item.thumbnail} />
                  //         <div>
                  //           <h3>{item.title}</h3>

                  //           {item.label ? (
                  //             <p>{item.label}</p>
                  //           ) : (
                  //             item.shortDescription && (
                  //               <p
                  //                 dangerouslySetInnerHTML={{
                  //                   __html: trimToTwoLines(
                  //                     item.shortDescription
                  //                   ),
                  //                 }}
                  //               />
                  //             )
                  //           )}
                  //         </div>
                  //       </div>
                  //     ))}
                  //   </Slider>
                  // ) : (
                  //   <div className="flex justify-center gap-4 forGridSecRoofs">
                  //     {productData.productAndCategory.map((item, index) => (
                  //       <div
                  //         className="change-product-card-color our-solution-card w-[100%]"
                  //         key={index}
                  //       >
                  //         <img src={item.thumbnail} />
                  //         <div>
                  //           <h3>{item.title}</h3>

                  //           {item.label ? (
                  //             <p>{item.label}</p>
                  //           ) : (
                  //             item.shortDescription && (
                  //               <p
                  //                 dangerouslySetInnerHTML={{
                  //                   __html: trimToTwoLines(
                  //                     item.shortDescription
                  //                   ),
                  //                 }}
                  //               />
                  //             )
                  //           )}
                  //         </div>
                  //       </div>
                  //     ))}
                  //   </div>
                  // )

                  <div
                    className={`flex justify-center flex-wrap gap-4 subcategory`}
                  >
                    {productData?.productAndCategory.map((item, index) => {
                      // {
                      //   console.log(item?.externalLink, "externalLink");
                      // }
                      // Determine the href based on template
                      // const getLinkHref = () => {
                      //   if (item.template === "product") return `/${item.slug}`;
                      //   if (
                      //     item.template === "subcategory" ||
                      //     item.template === "childcategory"
                      //   )
                      //     return `${productData.slug}/${item.slug}`;
                      //   return "#";
                      // };

                      const getLinkHref = () => {
                        if (item.template === "product") {
                          return `/${item.slug}`;
                        }

                        if (item.template === "subcategory") {
                          if (item?.externalLink) {
                            return item.externalLink;
                          }
                          return `${productData.slug}/${item.slug}`;
                        }

                        if (item.template === "childcategory") {
                          return `${productData.slug}/${item.slug}`;
                        }

                        return "#";
                      };

                      return (
                        <Link
                          href={getLinkHref()}
                          key={index}
                          target={
                            item.template === "subcategory" &&
                            item?.externalLink
                              ? "_blank"
                              : "_self"
                          }
                          className="block w-full md:w-[32%] lg:w-[24%]"
                        >
                          <div className="change-product-card-color our-solution-card w-[100%] cursor-pointer">
                            <img src={item.thumbnail} />
                            <div>
                              <h3>{item.title}</h3>

                              {item.label ? (
                                <p>{item.label}</p>
                              ) : (
                                item.shortDescription && (
                                  <p
                                    dangerouslySetInnerHTML={{
                                      __html: trimToTwoLines(
                                        item.shortDescription
                                      ),
                                    }}
                                  />
                                )
                              )}

                              {/* Use a styled <span> instead of <Link> since the outer div is already a link */}
                              <Link
                                className="main-btn hover:bg-[--red-color] hover:!text-white"
                                href={getLinkHref()}
                                target={
                                  item.template === "subcategory" &&
                                  item?.externalLink
                                    ? "_blank"
                                    : "_self"
                                }
                              >
                                {item?.externalLink
                                  ? `Explore More`
                                  : `View Details`}
                              </Link>
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                ) : (
                  <div
                    className={`flex justify-center flex-wrap gap-4 ${
                      !isParent ? "subcategory" : ""
                    }`}
                  >
                    {productData?.productAndCategory.map((item, index) => {
                      // Determine the href based on template
                      const getLinkHref = () => {
                        if (item.template === "product") {
                          return `/${item.slug}`;
                        }

                        if (item.template === "subcategory") {
                          if (item?.externalLink) {
                            return item.externalLink;
                          }
                          return `${productData.slug}/${item.slug}`;
                        }

                        if (item.template === "childcategory") {
                          return `${productData.slug}/${item.slug}`;
                        }

                        return "#";
                      };

                      return (
                        <Link
                          href={getLinkHref()}
                          target={
                            item.template === "subcategory" &&
                            item?.externalLink
                              ? "_blank"
                              : "_self"
                          }
                          key={index}
                          className="block w-full md:w-[32%] lg:w-[24%]"
                        >
                          <div className="change-product-card-color our-solution-card w-[100%] cursor-pointer">
                            <img src={item.thumbnail} />
                            <div>
                              <h3>{item.title}</h3>

                              {item.label ? (
                                <p>{item.label}</p>
                              ) : (
                                item.shortDescription && (
                                  <p
                                    dangerouslySetInnerHTML={{
                                      __html: trimToTwoLines(
                                        item.shortDescription
                                      ),
                                    }}
                                  />
                                )
                              )}

                              {/* Use a styled <span> instead of <Link> since the outer div is already a link */}
                              <Link
                                className="main-btn hover:bg-[--red-color] hover:!text-white"
                                href={getLinkHref()}
                              >
                                View Details
                              </Link>
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* {isParent && (
            <PopupForm options={["General", "Support", "Sales", "Feedback"]} />
          )} */}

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
