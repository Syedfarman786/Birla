import { PageService } from "@/services/api/endpoints/pageService";
import "../../../components/BlogDetailComponet/style.css";
import { BlogDetailResponse } from "@/services/types/blogDetailPageType";
import BlogDetailScreen from "@/components/BlogDetailComponet/BlogDetailScreen";
import NotFound from "@/app/[...not-found]/page";

export async function generateMetadata({ params }: { params: Promise<{ ["blog-detail"]: string }> }) {
    try {
      const resolvedParams = await params; // Await params to resolve it
      // console.log("Resolved Params:", resolvedParams); // Debugging
  
    //   if (!resolvedParams?.slug) {
    //     throw new Error("Category param is missing");
    //   }
  
      const directorSlug = resolvedParams['blog-detail'];
  
    //   console.log("Category Slug:", directorSlug); // Debugging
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
        // ... other metadata fields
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
      
          // console.log(response, "--------response");
      
          if (!response || !response.data || Object.keys(response.data).length === 0) {
            return NotFound();
          }
      
          //return <SolutionScreen data={response.data} />;
          return <BlogDetailScreen blogDetailData={response} />
        } catch (error) {
          console.error("Category fetch error:", error);
          return NotFound();
        }
  }

// const BlogDetailsPage = () => {

//     const params = useParams()
//     const blogDetailSlug = params["blog-detail"] as string;
//     console.log(params, "---------blogslug");
//     const WEB_BASE_URL = process.env.NEXT_PUBLIC_WEB_BASE_URL;

//     const [blogDetailData, setBlogDetailData] = useState<BlogDetailResponse | null>(null);

//     useEffect(() => {
//         getBlogDetailData();
//     }, [])

//     const getBlogDetailData = async () => {
//         const response = await PageService.getPageContent<BlogDetailResponse>(`/blog/${blogDetailSlug}`);
//         // console.log(response, "----------response")
//         setBlogDetailData(response);
//     }

//     const breadcrumbData = [
//         { label: "Home", href: "/"},
//         { label: "Blog", href: `${WEB_BASE_URL}/blog`},
//         { label: blogDetailData?.data.blog.title }
//     ];

//     return (
//         <>
//             <AboutBanner heading={blogDetailData?.data.blog.title} description={blogDetailData?.data.blog.shortDescription} desktopImg={blogDetailData?.data.blog.thumbnail} mobileImg={blogDetailData?.data.blog.thumbnail} status={blogDetailData?.status} />
//             <AboutPagePagination items={breadcrumbData} />
//             {/* <Link href="#" className="fixes-label">
//                 Reach Us
//             </Link> */}
//             <BlogDetail blogDetail={blogDetailData?.data} />
//             <BlogAlsoLike blogAlsoLike={blogDetailData?.data.relatedBlogs} />
//         </>
//     )
// }

// export default BlogDetailsPage;