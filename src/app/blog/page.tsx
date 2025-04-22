import BlogScreen from "@/components/BlogComponent/BlogScreen";
import { PageService } from "@/services/api/endpoints/pageService";
import { BlogPageData } from "@/services/types/blogPageTypes";

export async function generateMetadata() {
    try {
      const homePageData = await PageService.getPageContent<BlogPageData>("blog");
      const canonicalUrl = `https://birlanu.com/blog`;
      return {
        title: homePageData?.cms?.meta?.metaTitle || "Default Title",
        description: homePageData?.cms?.meta?.metaDescription || "Default description",
        // robots: homePageData?.cms?.meta?.metaRobots || "index, follow",
        openGraph: {
          title: homePageData?.cms?.meta?.ogTitle || homePageData?.cms?.meta?.metaTitle || "Default OG Title",
          description: homePageData?.cms?.meta?.ogDescription || homePageData?.cms?.meta?.metaDescription || "Default OG Description",
          url: homePageData?.cms?.meta?.ogUrl || "https://example.com",
          images: [{
            url: homePageData?.cms?.meta?.ogImage || "/default-og-image.jpg",
          }],
        },
        twitter: {
          title: homePageData?.cms?.meta?.twitterTitle || homePageData?.cms?.meta?.metaTitle || "Default Twitter Title",
          description: homePageData?.cms?.meta?.twitterDescription || homePageData?.cms?.meta?.metaDescription || "Default Twitter Description",
          images: homePageData?.cms?.meta?.twitterImage || "/default-twitter-image.jpg",
          card: homePageData?.cms?.meta?.twitterCard || "summary",
        },
        alternates: {
          canonical: canonicalUrl,
        },
        // ... other metadata fields
      };
    } catch (error) {
      return {
        title: "Default Title",
        description: "Default description",
      };
    }
  }
  
  export default async function BlogPage() {
    
    return <BlogScreen />
  }