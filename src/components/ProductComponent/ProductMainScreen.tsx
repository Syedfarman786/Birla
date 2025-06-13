"use client";
import AboutBanner from "../AboutComponent/AboutBanner";
import AboutPagePagination from "../AboutComponent/AboutPagePagination";

import CharminarSliderSec from "../CategoryComponent/CharminarSliderSec";
import SubCategoryList from "../CategoryComponent/subCategoryList";
import CharminarPromiseSec from "../CategoryComponent/CharminarPromiseSec";
import CharminarAdvantageSec from "../CategoryComponent/CharminarAdvatangeSec";
import KeyClientsec from "../CategoryComponent/KeyClientSec";

import HomeCustomerSection from "../../components/HomeComponents/HomeCustomerSection";
import Awards from "@/components/HomeComponents/HomeProjectSec";
import { CategoryData } from "@/services/types/categoryPageType";
import "./style.css";
import ProductCard from "../ProductComponent/ProductCard";
import ProductDetailSlider from "../../components/ProductComponent/ProductDetailSlider";
import Features from "../../components/ProductComponent/Features";
import Benefits from "../../components/ProductComponent/Benefits";
import RelatedProductSec from "../../components/ProductComponent/RelatedProductSec";
import ProductDetailPageProfileSec from "../../components/ProductComponent/ProductDetailPageProfileSec";

interface IPropsCategoryData {
  //   categoryData: CategoryData | null;
  productData: any;
}

const ProductMainScreen = ({ productData }: IPropsCategoryData) => {
  const breadcrumbData = [
    { label: "Home", href: "/" },
    { label: productData?.data.title },
  ];

  console.log(productData?.data, "productData");

  return (
    <>
      <AboutPagePagination items={breadcrumbData} />
      {/* <ProductDetailSlider />
      <Features />
      <Benefits />
      <ProductDetailPageProfileSec /> */}
      {/* <RelatedProductSec /> */}

      {/* <AboutBanner
        heading={productData?.data.title}
        description={productData?.data.shortDescription}
        desktopImg={productData?.data.bannerImage}
        mobileImg={productData?.data.thumbnail}
        status={productData?.status}
      />
      <AboutPagePagination items={breadcrumbData} /> */}
      {/* {productData?.data.subcategories &&
      productData?.data.subcategories.length > 0 ? (
        <CharminarSliderSec charminarData={productData?.data} />
      ) : (
        <SubCategoryList productsData={productData?.data} />
      )} */}

      {/* <ProductListing productData={productData?.data} /> */}
      {/* {console.log(productData?.data, "productAndCategory")} */}

      {/* <ProductCard isParent={true} productData={productData?.data} />

      <CharminarPromiseSec promiseData={productData?.data.promise} />
      <CharminarAdvantageSec advantageData={productData?.data.advantage} />
      <Awards
        homeProjectData={productData?.data.projects.projects}
        homeProjectDataStatus={productData?.data.projects.status}
      />
      <HomeCustomerSection
        categoryData={productData?.data.testimonials}
        testimonialDataStatus={productData?.data.testimonials.status.toString()}
      />
      <KeyClientsec clientData={productData?.data.clients} /> */}
    </>
  );
};

export default ProductMainScreen;
