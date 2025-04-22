import NotFound from "@/app/[...not-found]/page";
import InvestorSubSectionScreen from "@/components/InvestorComponent/InvestorSubSectionScreen";
import { PageService } from "@/services/api/endpoints/pageService";
import { BoardDirector } from "@/services/types/boardDirectorType";
import { BoardMeeting } from "@/services/types/boardMeetingPageType";
import { CommitteeInvestor } from "@/services/types/committeeInvestorPageType";
import { InvestorContactData } from "@/services/types/investorContactPageType";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {

    try {
        const resolvedParams = await params; // Await params to resolve it

        if (!resolvedParams?.slug) {
            throw new Error("Category param is missing");
        }

        const investorSlug = resolvedParams.slug; // Now category is resolved
        const homePageData = await PageService.getPageContent<BoardMeeting | InvestorContactData | CommitteeInvestor | BoardDirector>(`investor/${investorSlug}`);
        const canonicalUrl = `https://birlanu.com/investor/${investorSlug}`;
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

export default async function InvestorSubSection({ params }: { params: Promise<{ slug: string }> }) {
    try {
        const resolvedParams = await params;
        if (!resolvedParams?.slug) {
            throw new Error("Category param is missing");
        }
        const investorSlug = resolvedParams.slug;
        const response = await PageService.getPageContent<BoardMeeting | InvestorContactData | CommitteeInvestor | BoardDirector>(`investor/${investorSlug}`);;

        if (!response) {
            return NotFound();
        }

        return <InvestorSubSectionScreen investorData={response} />
    } catch (error) {
        console.error("Category fetch error:", error);
        return NotFound();
    }
}