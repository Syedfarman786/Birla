// "use client";
import React, { useEffect, useState } from "react";
import "../globals.css";
import AboutPagePagination from "../../components/AboutComponent/AboutPagePagination";
import CharminarSliderSec from "../../components/CategoryComponent/CharminarSliderSec";
import CharminarPromiseSec from "../../components/CategoryComponent/CharminarPromiseSec";
import CharminarAdvantageSec from "../../components/CategoryComponent/CharminarAdvatangeSec";
import HomeCustomerSection from "../../components/HomeComponents/HomeCustomerSection";
import KeyClientsec from "../../components/CategoryComponent/KeyClientSec";
import SubCategoryList from "../../components/CategoryComponent/subCategoryList";
import { PageService } from "@/services/api/endpoints/pageService";
import { CategoryData, Data } from "@/services/types/categoryPageType";
import { useParams, useRouter } from 'next/navigation';
import AboutBanner from "../../components/AboutComponent/AboutBanner";
import "../../components/CategoryComponent/style.css";
import NotFound from "../[...not-found]/page";
import Awards from "@/components/HomeComponents/HomeProjectSec";
import SolutionScreen from "@/components/CategoryComponent/SolutionScreen";
import { HomePageData } from "@/services/types/homePageTypes";

// export async function generateMetadata({
//   params,
//   // searchParams,
// }: {
//   params: { category ?: string };
//   // searchParams?: { [key: string]: string | string[] | undefined };
// }) {
//   // const params = useParams()
//   // const category = params?.category as string;

//   // console.log(params, "---------slug");
//   try {
//     if (!params?.category) {
//       throw new Error("Category param is missing");
//     }
//     const categorySlug = params.category;
//     const homePageData = await PageService.getPageContent<Data>(`category/${categorySlug}`);
//     return {
//       title: homePageData?.meta?.metaTitle || "Default Title",
//       description: homePageData?.meta?.metaDescription || "Default description",
//       robots: homePageData?.meta?.metaRobots || "index, follow",
//       openGraph: {
//         title: homePageData?.meta?.ogTitle || homePageData?.meta?.metaTitle || "Default OG Title",
//         description: homePageData?.meta?.ogDescription || homePageData?.meta?.metaDescription || "Default OG Description",
//         url: homePageData?.meta?.ogUrl || "https://example.com",
//         images: [{
//           url: homePageData?.meta?.ogImage || "/default-og-image.jpg",
//         }],
//       },
//       twitter: {
//         title: homePageData?.meta?.twitterTitle || homePageData?.meta?.metaTitle || "Default Twitter Title",
//         description: homePageData?.meta?.twitterDescription || homePageData?.meta?.metaDescription || "Default Twitter Description",
//         images: homePageData?.meta?.twitterImage || "/default-twitter-image.jpg",
//         card: homePageData?.meta?.twitterCard || "summary",
//       },
//       // ... other metadata fields
//     };
//   } catch (error) {
//     return {
//       title: "Default Title",
//       description: "Default description",
//     };
//   }
// }

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  try {
    const resolvedParams = await params; // Await params to resolve it
    // console.log("Resolved Params:", resolvedParams); // Debugging

    if (!resolvedParams?.category) {
      throw new Error("Category param is missing");
    }

    const categorySlug = resolvedParams.category; // Now category is resolved
    const homePageData = await PageService.getPageContent<CategoryData>(`category/${categorySlug}`);
    // console.log("Home Page Data:", homePageData); // Debugging
    const canonicalUrl = `https://birlanu.com/${categorySlug}`;

    return {
      title: homePageData?.data?.meta?.metaTitle || "BirlaNu",
      description: homePageData?.data?.meta?.metaDescription || "Default description",
      // robots: homePageData?.data?.meta?.metaRobots || "index, follow",
      openGraph: {
        title: homePageData?.data?.meta?.ogTitle || homePageData?.data?.meta?.metaTitle || "Default OG Title",
        description: homePageData?.data?.meta?.ogDescription || homePageData?.data?.meta?.metaDescription || "Default OG Description",
        url: homePageData?.data?.meta?.ogUrl || "https://example.com",
        images: [{ url: homePageData?.data?.meta?.ogImage || "/default-og-image.jpg" }],
      },
      twitter: {
        title: homePageData?.data?.meta?.twitterTitle || homePageData?.data?.meta?.metaTitle || "Default Twitter Title",
        description: homePageData?.data?.meta?.twitterDescription || homePageData?.data?.meta?.metaDescription || "Default Twitter Description",
        images: homePageData?.data?.meta?.twitterImage || "/default-twitter-image.jpg",
        card: homePageData?.data?.meta?.twitterCard || "summary",
      },
      alternates: {
        canonical: canonicalUrl,
      },
    };
  } catch (error) {
    console.error("Error fetching metadata:", error);
    return {
      title: "BirlaNu",
      description: "Default description",
    };
  }
}

export default async function SolutionPage({ params }: { params: Promise<{ category: string }> }) {

  try {
    const resolvedParams = await params;
    const categorySlug = resolvedParams.category;
    
    const response = await PageService.getPageContent<CategoryData>(`category/${categorySlug}`);

    // console.log(response, "--------response");

    if (!response || !response.data || Object.keys(response.data).length === 0) {
      return NotFound();
    }

    //return <SolutionScreen data={response.data} />;
    return <SolutionScreen categoryData={response} />
  } catch (error) {
    console.error("Category fetch error:", error);
    return NotFound();
  }
}

// export default async function SolutionPage({ params }: Props) {
  
//   return <SolutionScreen />
// }

// const solutionPage = () => {

//   const params = useParams()
//   const router = useRouter();
//   const category = params?.category as string;
//   // console.log(category, "---------slug");
//   // console.log("good the console runs")

//   const [categoryData, setCategoryData] = useState<CategoryData | null>(null);

//   if (category === "not-found") {
//     NotFound();
//   }

  
//   const getCategoryData = async () => {
//     try {
//       const response = await PageService.getPageContent<CategoryData>(`category/${category}`);
//       if (!response) {
//         router.push("/not-found"); // Use Next.js's notFound instead of router.push
//       }
//       // console.log(response, "--------response");
//       setCategoryData(response)
//     }catch (error){
//       console.log("Error : ", error);
//       router.push("/not-found");
//     }
//   }
  
//   useEffect(() => {
//     getCategoryData();
//   }, [category])

//   const [isSubCategory, setIsSubCategory] = useState(true);

//   const breadcrumbData = [
//     { label: "Home", href: "/" },
//     { label: categoryData?.data.title, }
//   ];
//   const [customerSectionContent, setCustomerSectionContent] = useState({
//     MainHeading: "Testimonials",
//   });

//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth <= 768) {
//         setCustomerSectionContent({ MainHeading: " WHAT OUR CUSTOMERS SAY" });
//       } else {
//         setCustomerSectionContent({ MainHeading: "Testimonials" });
//       }
//     };
//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   return (
//     <>
//       <AboutBanner heading={categoryData?.data.title} description={categoryData?.data.shortDescription} desktopImg={categoryData?.data.bannerImage} mobileImg={categoryData?.data.thumbnail} status={categoryData?.status} />
//       <AboutPagePagination items={breadcrumbData} />
//       {categoryData?.data.subcategories && categoryData?.data.subcategories.length > 0 ? (
//         <CharminarSliderSec charminarData={categoryData?.data} />
//       ) : (
//         <SubCategoryList productsData={categoryData?.data} />
//       )}
//       <CharminarPromiseSec promiseData={categoryData?.data.promise} />
//       <CharminarAdvantageSec advantageData={categoryData?.data.advantage} />
//       <Awards homeProjectData={categoryData?.data.projects.projects} homeProjectDataStatus={categoryData?.data.projects.status} />
//       <HomeCustomerSection categoryData={categoryData?.data.testimonials} testimonialDataStatus={categoryData?.data.testimonials.status.toString()} />
//       <KeyClientsec clientData={categoryData?.data.clients} />
//       {/* <Link href="/contact-us" className="fixes-label">
//         Reach us
//       </Link> */}
//     </>
//   );
// };

// export default solutionPage;