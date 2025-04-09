
import BlogScreen from "@/components/BlogComponent/BlogScreen";
import "../../components/BlogComponent/style.css";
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

// const BlogPage = () => {

//     const [blogData, setBlogData] = useState<BlogPageData | null>(null);
//     const [currentPage, setCurrentPage] = useState<number>(1);
//     const [lastPage, setLastPage] = useState<number>(1);

//     useEffect(() => {
//         if (currentPage === 1) {
//             setBlogData(null);
//         }
//         getBlogPageData(currentPage);
//     }, [currentPage])

//     const getBlogPageData = async (page: number) => {
//         const data = await PageService.getPageContent<BlogPageData>(`/blog?page=${page}`);
//         // console.log(data, "-------------data");
//         if (data?.data?.length) {
//             console.log("good");
//             setBlogData((prevData) => ({
//                 ...prevData,
//                 cms : data.cms,
//                 data: prevData && page !== 1 ? [...prevData.data, ...data.data] : data.data,
//                 pagination: data.pagination,
//                 status: data.status,
//                 message: data.message
//             }));
//             setLastPage(data?.pagination.lastPage);
//         }
//     }

//     const loadMoreData = () => {
//         if (currentPage < lastPage) {
//             const nextPage = currentPage + 1;
//             setCurrentPage(nextPage);
//         }
//     }

//     const breadcrumbData = [
//         { label: "Home", href: "/" },
//         { label: blogData?.cms.title }
//     ];

//     return (
//         <>
//             <AboutBanner heading={blogData?.cms.title} description={blogData?.cms.description} desktopImg={blogData?.cms.desktopBannerImage} mobileImg={blogData?.cms.mobileBannerImage} status={blogData?.status} />
//             <AboutPagePagination items={breadcrumbData} />
//             {/* <Link href="#" className="fixes-label">
//                 Reach Us
//             </Link> */}
//             <BlogCard blogCardData={blogData?.data} />
//             {currentPage < lastPage && (
//                 <section className="flex justify-center ">
//                     <button className="border-t-[2px] border-b-[2px] border-[var(--red-color)] px-20 py-3 self-center flex" onClick={loadMoreData}><p>Load More</p></button>
//                 </section>
//             )}
//             {/* <BlogVideo blogVideoData={blogData?.cms.commitment} /> */}
//         </>
//     )
// }

// export default BlogPage;