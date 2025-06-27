"use client";
import AboutBanner from "../AboutComponent/AboutBanner";
import AboutPagePagination from "../AboutComponent/AboutPagePagination";
import CharminarSliderSec from "./CharminarSliderSec";
import SubCategoryList from "./subCategoryList";
import CharminarPromiseSec from "./CharminarPromiseSec";
import CharminarAdvantageSec from "./CharminarAdvatangeSec";
import KeyClientsec from "./KeyClientSec";
import HomeCustomerSection from "../../components/HomeComponents/HomeCustomerSection";
import Awards from "@/components/HomeComponents/HomeProjectSec";
import { CategoryData } from "@/services/types/categoryPageType";
import "./style.css";
import ProductCard from "../ProductComponent/ProductCard";

interface IPropsCategoryData {
  categoryData: CategoryData | null;
}

const SolutionScreen = ({ categoryData }: IPropsCategoryData) => {
  const breadcrumbData = [
    { label: "Home", href: "/" },
    { label: categoryData?.data.title },
  ];

  return (
    <>
      <AboutBanner
        heading={categoryData?.data.title}
        description={categoryData?.data.shortDescription}
        desktopImg={categoryData?.data.bannerImage}
        mobileImg={categoryData?.data.thumbnail}
        status={categoryData?.status}
      />
      <AboutPagePagination items={breadcrumbData} />
      {/* {categoryData?.data.subcategories &&
      categoryData?.data.subcategories.length > 0 ? (
        <CharminarSliderSec charminarData={categoryData?.data} />
      ) : (
        <SubCategoryList productsData={categoryData?.data} />
      )} */}

      {/* <ProductListing productData={categoryData?.data} /> */}
      {/* {console.log(categoryData?.data, "productAndCategory")} */}

      {categoryData?.data?.description && (
        <div className="charminar-slider-sec-main">
          <div className="container_">
            <p
              className="pagination-content"
              dangerouslySetInnerHTML={{
                __html: categoryData?.data?.description || "",
              }}
            ></p>
          </div>
        </div>
      )}

      <ProductCard isParent={true} productData={categoryData?.data} />

      <CharminarPromiseSec promiseData={categoryData?.data.promise} />
      <CharminarAdvantageSec advantageData={categoryData?.data.advantage} />
      <Awards
        homeProjectData={categoryData?.data.projects.projects}
        homeProjectDataStatus={categoryData?.data.projects.status}
      />
      <HomeCustomerSection
        categoryData={categoryData?.data.testimonials}
        testimonialDataStatus={categoryData?.data.testimonials.status.toString()}
      />
      <KeyClientsec clientData={categoryData?.data.clients} />
    </>
  );
};

export default SolutionScreen;
