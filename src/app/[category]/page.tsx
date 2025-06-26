import React from "react";
import "../globals.css";
import { PageService } from "@/services/api/endpoints/pageService";
import { CategoryData, Data } from "@/services/types/categoryPageType";
import NotFound from "../[...not-found]/page";
import SolutionScreen from "@/components/CategoryComponent/SolutionScreen";
import { PrivacyData } from "@/services/types/privacyDataTypes";
import DynamicPageData from "@/components/CategoryComponent/DynamicPageData";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  try {
    const resolvedParams = await params;

    if (!resolvedParams?.category) {
      throw new Error("Category param is missing");
    }

    const categorySlug = resolvedParams.category; // Now category is resolved
    const homePageData = await PageService.getPageContent<
      CategoryData | PrivacyData
    >(`category/${categorySlug}`);
    const canonicalUrl = `https://birlanu.com/${categorySlug}`;

    return {
      title: homePageData?.data?.meta?.metaTitle || "BirlaNu",
      description:
        homePageData?.data?.meta?.metaDescription || "Default description",
      // robots: homePageData?.data?.meta?.metaRobots || "index, follow",
      openGraph: {
        title:
          homePageData?.data?.meta?.ogTitle ||
          homePageData?.data?.meta?.metaTitle ||
          "Default OG Title",
        description:
          homePageData?.data?.meta?.ogDescription ||
          homePageData?.data?.meta?.metaDescription ||
          "Default OG Description",
        url: homePageData?.data?.meta?.ogUrl || "https://example.com",
        images: [
          { url: homePageData?.data?.meta?.ogImage || "/default-og-image.jpg" },
        ],
      },
      twitter: {
        title:
          homePageData?.data?.meta?.twitterTitle ||
          homePageData?.data?.meta?.metaTitle ||
          "Default Twitter Title",
        description:
          homePageData?.data?.meta?.twitterDescription ||
          homePageData?.data?.meta?.metaDescription ||
          "Default Twitter Description",
        images:
          homePageData?.data?.meta?.twitterImage ||
          "/default-twitter-image.jpg",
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

export default async function SolutionPage({
  params,
}: // searchParams,
{
  params: Promise<{ category: string }>;
  // searchParams: { preview?: string };
}) {
  try {
    const resolvedParams = await params;
    const categorySlug = resolvedParams.category;
    // const isPreview = searchParams.preview === "true";

    let apiUrl = `category/${categorySlug}`;
    // if (isPreview) {
    //   apiUrl += "?preview=true";
    // }

    // const response = await PageService.getPageContent<
    //   CategoryData | PrivacyData
    // >(`category/${categorySlug}`);

    const response = await PageService.getPageContent<
      CategoryData | PrivacyData
    >(apiUrl);

    if (
      !response ||
      !response.data ||
      Object.keys(response.data).length === 0
    ) {
      return NotFound();
    }

    // return <SolutionScreen data={response} />
    return <DynamicPageData data={response} />;
  } catch (error) {
    console.error("Category fetch error:", error);
    return NotFound();
  }
}
