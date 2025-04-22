import { PageService } from "@/services/api/endpoints/pageService";
import { BlogDetailResponse } from "@/services/types/blogDetailPageType";
import BlogDetailScreen from "@/components/BlogDetailComponet/BlogDetailScreen";
import NotFound from "@/app/[...not-found]/page";

export async function generateMetadata({ params }: { params: Promise<{ ["blog-detail"]: string }> }) {
    try {
      const resolvedParams = await params; // Await params to resolve it
      const directorSlug = resolvedParams['blog-detail'];
  
      const homePageData = await PageService.getPageContent<BlogDetailResponse>(`/blog/${directorSlug}`);
      const canonicalUrl = `https://birlanu.com/blog/${directorSlug}`;
      return {
        title: homePageData?.data?.blog?.meta?.metaTitle || "BirlaNu",
        description: homePageData?.data?.blog?.meta?.metaDescription || "Default description",
        // robots: homePageData?.data?.blog?.meta?.metaRobots || "index, follow",
        openGraph: {
          title: homePageData?.data?.blog?.meta?.ogTitle || homePageData?.data?.blog?.meta?.metaTitle || "Default OG Title",
          description: homePageData?.data?.blog?.meta?.ogDescription || homePageData?.data?.blog?.meta?.metaDescription || "Default OG Description",
          url: homePageData?.data?.blog?.meta?.ogUrl || "https://example.com",
          images: [{
            url: homePageData?.data?.blog?.meta?.ogImage || "/default-og-image.jpg",
          }],
        },
        twitter: {
          title: homePageData?.data?.blog?.meta?.twitterTitle || homePageData?.data?.blog?.meta?.metaTitle || "Default Twitter Title",
          description: homePageData?.data?.blog?.meta?.twitterDescription || homePageData?.data?.blog?.meta?.metaDescription || "Default Twitter Description",
          images: homePageData?.data?.blog?.meta?.twitterImage || "/default-twitter-image.jpg",
          card: homePageData?.data?.blog?.meta?.twitterCard || "summary",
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
  
  export default async function BlogDetailsPage({ params }: { params: Promise<{ ["blog-detail"]: string }> }) {
    
    const resolvedParams = await params; 
      const directorSlug = resolvedParams['blog-detail'];
      try {
          const response = await PageService.getPageContent<BlogDetailResponse>(`/blog/${directorSlug}`);
      
          if (!response || !response.data || Object.keys(response.data).length === 0) {
            return NotFound();
          }
      
          return <BlogDetailScreen blogDetailData={response} />
        } catch (error) {
          console.error("Category fetch error:", error);
          return NotFound();
        }
  }