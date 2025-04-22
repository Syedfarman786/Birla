import React from "react";
import { PageService } from "@/services/api/endpoints/pageService";
import { AboutPageData } from "@/services/types/aboutPageTypes";
import AboutUsScreen from "@/components/AboutComponent/AboutScreen";
import NotFound from "../[...not-found]/page";

export async function generateMetadata() {
  try {
    const homePageData = await PageService.getPageContent<AboutPageData>("about-us");
    const canonicalUrl = `https://birlanu.com/about-us`;
    return {
      title: homePageData?.meta?.metaTitle || "BirlaNu",
      description: homePageData?.meta?.metaDescription || "Default description",
      // robots: homePageData?.meta?.metaRobots || "index, follow",
      openGraph: {
        title: homePageData?.meta?.ogTitle || homePageData?.meta?.metaTitle || "Default OG Title",
        description: homePageData?.meta?.ogDescription || homePageData?.meta?.metaDescription || "Default OG Description",
        url: homePageData?.meta?.ogUrl || "https://example.com",
        images: [{
          url: homePageData?.meta?.ogImage || "/default-og-image.jpg",
        }],
      },
      twitter: {
        title: homePageData?.meta?.twitterTitle || homePageData?.meta?.metaTitle || "Default Twitter Title",
        description: homePageData?.meta?.twitterDescription || homePageData?.meta?.metaDescription || "Default Twitter Description",
        images: homePageData?.meta?.twitterImage || "/default-twitter-image.jpg",
        card: homePageData?.meta?.twitterCard || "summary",
      },
      alternates: {
        canonical: canonicalUrl,
      },
    };
  } catch (error) {
    return {
      title: "BirlaNu",
      description: "Default description",
    };
  }
}

export default async function AboutUsPage() {

  try {
    const response = await PageService.getPageContent<AboutPageData>("about-us");

    if (!response) {
      return NotFound();
    }

    return <AboutUsScreen aboutData={response} />
  } catch (error) {
    console.error("Category fetch error:", error);
    return NotFound();
  }
}