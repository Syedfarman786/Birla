"use client"
import { useEffect, useState } from "react";
import AboutBanner from "../AboutComponent/AboutBanner";
import AboutPagePagination from "../AboutComponent/AboutPagePagination";
import CharminarSliderSec from "./CharminarSliderSec";
import SubCategoryList from "./subCategoryList";
import CharminarPromiseSec from "./CharminarPromiseSec";
import CharminarAdvantageSec from "./CharminarAdvatangeSec";
import KeyClientsec from "./KeyClientSec";
import HomeCustomerSection from "../../components/HomeComponents/HomeCustomerSection";
import Awards from "@/components/HomeComponents/HomeProjectSec";
import { useParams, useRouter } from "next/navigation";
import { CategoryData } from "@/services/types/categoryPageType";
import NotFound from "@/app/[...not-found]/page";
import { PageService } from "@/services/api/endpoints/pageService";
import { usePageContent } from "@/utils/hooks/usePageContent";

interface IPropsCategoryData{
  categoryData : CategoryData | null;

}

const SolutionScreen = ({categoryData} : IPropsCategoryData) => {

  const params = useParams()
  const router = useRouter();
  const category = params?.category as string;
  // console.log(categoryData, "---------categoryData");
  // console.log("good the console runs")
  // const { data } = usePageContent(`category/${category}`);


  // const [categoryData, setCategoryData] = useState<CategoryData | null>(data);
  // const [notFound, setNotFound] = useState(false);

  // if (category === "not-found") {
  //   NotFound();
  // }


  // const getCategoryData = async () => {
  //   try {
  //     const response = await PageService.getPageContent<CategoryData>(`category/${category}`);
  //     if (response.status === 400) {
  //       // router.push("/not-found"); // Use Next.js's notFound instead of router.push
  //       setNotFound(true);
  //       return;
  //     }
  //     // console.log(response, "--------response");
  //     setCategoryData(response)
  //   } catch (error) {
  //     console.log("Error : ", error);
  //     // router.push("/not-found");
  //     setNotFound(true);
  //   }
  // }

  // useEffect(() => {
  //   getCategoryData();
  // }, [category])

  const [isSubCategory, setIsSubCategory] = useState(true);

  const breadcrumbData = [
    { label: "Home", href: "/" },
    { label: categoryData?.data.title, }
  ];
  const [customerSectionContent, setCustomerSectionContent] = useState({
    MainHeading: "Testimonials",
  });

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setCustomerSectionContent({ MainHeading: " WHAT OUR CUSTOMERS SAY" });
      } else {
        setCustomerSectionContent({ MainHeading: "Testimonials" });
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {/* {notFound ? NotFound() : (
        <> */}
          <AboutBanner heading={categoryData?.data.title} description={categoryData?.data.shortDescription} desktopImg={categoryData?.data.bannerImage} mobileImg={categoryData?.data.thumbnail} status={categoryData?.status} />
          <AboutPagePagination items={breadcrumbData} />
          {categoryData?.data.subcategories && categoryData?.data.subcategories.length > 0 ? (
            <CharminarSliderSec charminarData={categoryData?.data} />
          ) : (
            <SubCategoryList productsData={categoryData?.data} />
          )}
          <CharminarPromiseSec promiseData={categoryData?.data.promise} />
          <CharminarAdvantageSec advantageData={categoryData?.data.advantage} />
          <Awards homeProjectData={categoryData?.data.projects.projects} homeProjectDataStatus={categoryData?.data.projects.status} />
          <HomeCustomerSection categoryData={categoryData?.data.testimonials} testimonialDataStatus={categoryData?.data.testimonials.status.toString()} />
          <KeyClientsec clientData={categoryData?.data.clients} />
          {/* <Link href="/contact-us" className="fixes-label">
          Reach us
        </Link> */}
        {/* </>
      )} */}
    </>
  );
};

export default SolutionScreen;