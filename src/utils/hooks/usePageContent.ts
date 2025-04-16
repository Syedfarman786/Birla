// // hooks/usePageContent.ts
// import { PageService } from "@/services/api/endpoints/pageService";
import { useState, useEffect } from "react";
import NotFound from "@/app/[...not-found]/page";

import { PageService } from "@/services/api/endpoints/pageService";
import { useRouter } from "next/navigation";

interface ApiResponse<T> {
  status: number;
  message?: string;
  data?: T;
}

export const usePageContent = <T = any>(slug: string) => {
  const [data, setData] = useState<any | null>(null);
  // const [notFound, setNotFound] = useState(false);

  const router = useRouter();
  
  const fetchPageData = async () => {
    try {
      const response: any = await PageService.getPageContent<T>(slug);

      if (response.status === 400 || response.status === 404) {
        // setNotFound(true);
        // return NotFound();
        router.push("/not-found");
      } else {
        setData(response);
      }
    } catch (error) {
      console.error("Error fetching page content:", error);
      router.push("/not-found");
      // setNotFound(true);
    }
  };

  useEffect(() => {

    if (slug) {
      fetchPageData();
    }
  }, [slug]);

  return { data };
};


// lib/fetchPageProps.ts


// export const fetchPageProps = async (slug: string) => {
//   try {

//     console.log(slug, "--------slug") 
//     const response : any = await PageService.getPageContent(slug);

//     if (
//       response?.status === 400 ||
//       response?.status === 404 ||
//       !response?.data
//     ) {
//       return { notFound: true };
//     }

//     return {
//       props: {
//         data: response.data,
//       },
//     };
//   } catch (error) {
//     console.error(`Error fetching data for slug "${slug}":`, error);
//     return { notFound: true };
//   }
// };
