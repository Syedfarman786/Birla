import NewsroomScreen from "@/components/NewsroomComponent/NewsroomScreen";
import { PageService } from "@/services/api/endpoints/pageService";
import { NewroomCMS } from "@/services/types/newroomPageType";
import NotFound from "../[...not-found]/page";


export async function generateMetadata() {
  try {
    const homePageData = await PageService.getPageContent<NewroomCMS>("newsroom");
    const canonicalUrl = `https://birlanu.com/newsroom`;
    return {
      title: homePageData?.data?.meta?.metaTitle || "BirlaNu",
      description: homePageData?.data?.meta?.metaDescription || "Default description",
      // robots: homePageData?.data?.meta?.metaRobots || "index, follow",
      openGraph: {
        title: homePageData?.data?.meta?.ogTitle || homePageData?.data?.meta?.metaTitle || "Default OG Title",
        description: homePageData?.data?.meta?.ogDescription || homePageData?.data?.meta?.metaDescription || "Default OG Description",
        url: homePageData?.data?.meta?.ogUrl || "https://example.com",
        images: [{
          url: homePageData?.data?.meta?.ogImage || "/default-og-image.jpg",
        }],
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
    return {
      title: "BirlaNu",
      description: "Default description",
    };
  }
}

export default async function NewsroomPage() {

  try {
    const response = await PageService.getPageContent<NewroomCMS>("newsroom");

    if (!response) {
      return NotFound();
    }

    return <NewsroomScreen newsroomData={response} />
  } catch (error) {
    console.error("Category fetch error:", error);
    return NotFound();
  }
}