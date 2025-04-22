import LifeAtBirlaNuScreen from "@/components/LifeBirlanuComponent/LifeAtBirlaNuScreen";
import { PageService } from "@/services/api/endpoints/pageService";
import { LifeBirlaNu } from "@/services/types/lifeBirlaNuPageType";
import NotFound from "../[...not-found]/page";


export async function generateMetadata() {
  try {
    const homePageData = await PageService.getPageContent<LifeBirlaNu>("life");
    const canonicalUrl = `https://birlanu.com/people`;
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

export default async function LifeAtBirlaNu() {

  try {
    const response = await PageService.getPageContent<LifeBirlaNu>("life");

    if (!response) {
      return NotFound();
    }

    return <LifeAtBirlaNuScreen peopleData={response} />
  } catch (error) {
    console.error("Category fetch error:", error);
    return NotFound();
  }
}