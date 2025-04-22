import { PageService } from "@/services/api/endpoints/pageService";
import { CommitteeDetail } from "@/services/types/committeeDetailPageType";
import CommitteInvestorDetailScreen from "@/components/CommitteeInvestorDetailComponent/CommitteInvestorDetailScreen";
import NotFound from "@/app/[...not-found]/page";

export async function generateMetadata({ params }: { params: Promise<{ slug: string, committeInvestorDetail: string }> }) {
  try {
    const resolvedParams = await params; // Await params to resolve it

    if (!resolvedParams?.slug || !resolvedParams.committeInvestorDetail) {
      throw new Error("Category param is missing");
    }

    const directorSlug = resolvedParams.slug;
    const committeDetailSlug = resolvedParams.committeInvestorDetail;

    const homePageData = await PageService.getPageContent<CommitteeDetail>(`/investor/${directorSlug}/${committeDetailSlug}`);
    const canonicalUrl = `https://birlanu.com/investor/${directorSlug}/${committeDetailSlug}`;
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

export default async function CommitteInvestorDetailPage({ params }: { params: Promise<{ slug: string, committeInvestorDetail: string }> }) {

  try {
    const resolvedParams = await params; // Await params to resolve it

    if (!resolvedParams?.slug || !resolvedParams.committeInvestorDetail) {
      throw new Error("Category param is missing");
    }

    const directorSlug = resolvedParams.slug;
    const committeDetailSlug = resolvedParams.committeInvestorDetail;
    const response = await PageService.getPageContent<CommitteeDetail>(`/investor/${directorSlug}/${committeDetailSlug}`);

    if (!response) {
      return NotFound();
    }

    return <CommitteInvestorDetailScreen detailData={response} />
  } catch (error) {
    console.error("Category fetch error:", error);
    return NotFound();
  }
}