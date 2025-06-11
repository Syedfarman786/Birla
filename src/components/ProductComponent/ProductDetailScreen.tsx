"use client";
import { ProductDetailData } from "@/services/types/productDetailType";
import AboutPagePagination from "../AboutComponent/AboutPagePagination";
import Benefits from "./Benefits";
import Features from "./Features";
import ProductDetailPageProfileSec from "./ProductDetailPageProfileSec";
import ProductDetailSlider from "./ProductDetailSlider";
import RelatedProductSec from "./RelatedProductSec";
import "./style.css";

interface IPropsProductData {
  productData: ProductDetailData;
}

const ProductDetailScreen = ({ productData }: IPropsProductData) => {
  const breadcrumbData = [
    { label: "Home", href: "/" },
    { label: productData?.data.title },
  ];

  return (
    <>
      <AboutPagePagination items={breadcrumbData} />
      <ProductDetailSlider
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
      />
      <Features feature={productData.data.features} />
      <Benefits benefits={productData.data.benefits} />
      <ProductDetailPageProfileSec
        certifications={productData.data.certifications}
        specification={productData.data.technicalSpecification}
        faqs={productData.data.faqs}
        videos={productData.data.videos}
        thumbnail={productData.data.thumbnail}
        information={productData.data.description}
      />
      <RelatedProductSec />
    </>
  );
};

export default ProductDetailScreen;
