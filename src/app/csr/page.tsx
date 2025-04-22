import { PageService } from "@/services/api/endpoints/pageService";
import { CSRPageData } from "@/services/types/csrPageType";
import CSRScreen from "@/components/CsrComponent/CSRScreen";
import NotFound from "../[...not-found]/page";

export async function generateMetadata() {
    try {
      const homePageData = await PageService.getPageContent<CSRPageData>("csr");
      const canonicalUrl = `https://birlanu.com/csr`;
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
        // ... other metadata fields
      };
    } catch (error) {
      return {
        title: "BirlaNu",
        description: "Default description",
      };
    }
  }
  
  export default async function CsrPage() {

    try {
      const response = await PageService.getPageContent<CSRPageData>("csr");
  
      if (!response) {
        return NotFound();
      }

      return <CSRScreen csrData={response} />
    } catch (error) {
      console.error("Category fetch error:", error);
      return NotFound();
    }
  }