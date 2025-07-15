"use client";
import { ProductDetailData } from "@/services/types/productDetailType";
import AboutPagePagination from "../AboutComponent/AboutPagePagination";
import Benefits from "./Benefits";
import Features from "./Features";
import ProductDetailPageProfileSec from "./ProductDetailPageProfileSec";
import ProductDetailSlider from "./ProductDetailSlider";
import RelatedProductSec from "./RelatedProductSec";
import { useRouter } from "next/navigation";
import "./style.css";

interface IPropsProductData {
  productData: ProductDetailData;
}

const ProductDetailScreen = ({ productData }: IPropsProductData) => {
  const breadcrumbData = [
    { label: "Home", href: "/" },
    { label: productData?.data.title },
  ];

  const router = useRouter();

  return (
    <>
      <AboutPagePagination items={breadcrumbData} />
      <ProductDetailSlider
        thumbnail={productData.data.thumbnail}
        title={productData.data.title}
        description={productData.data.description}
        shortDescription={productData.data.shortDescription}
        label={productData.data.label}
        thickness={productData.data.thickness}
        sku={productData.data.sku}
        standardSpecification={productData.data.standardSpecification}
        areaOfUsage={productData.data.areaOfUsage}
        images={productData.data.images}
        sizeDetails={productData.data.sizeDetails}
        standardSpecificationDetails={
          productData.data.standardSpecificationDetails
        }
        areaOfUsageDetails={productData.data.areaOfUsageDetails}
        brochure={productData.data.brochure}
        technicalDataSheet={productData.data.technicalDataSheet}
        externalButtonName={productData.data.externalButtonName}
        externalButtonLink={productData.data.externalButtonLink}
      />

      {productData?.data?.features?.status == "1" && (
        <Features feature={productData.data.features} />
      )}

      {productData?.data?.benefits?.status == "1" && (
        <Benefits benefits={productData.data.benefits} />
      )}

      <ProductDetailPageProfileSec
        certifications={productData.data.certifications}
        specification={productData.data.technicalSpecification}
        faqs={productData.data.faqs}
        videos={productData.data.videos}
        thumbnail={productData.data.thumbnail}
        information={productData.data.description}
      />

      {productData?.data?.relatedProduct?.status == "1" ? (
        <RelatedProductSec relatedProduct={productData.data.relatedProduct} />
      ) : (
        <div className="lg:mb-20 mb-10"></div>
      )}

      <div className="lg:mb-20 mb-10">
        {/* <button
          onClick={() => router.back()}
          className="main-btn product-detail-main-btn"
        >
          Go Back
        </button> */}
        <button
          onClick={
            productData?.data?.redirectSlug
              ? () => router.push(`/${productData.data.redirectSlug}`)
              : () => router.back()
          }
          className="main-btn product-detail-main-btn"
        >
          Go Back
        </button>
      </div>
    </>
  );
};

export default ProductDetailScreen;
