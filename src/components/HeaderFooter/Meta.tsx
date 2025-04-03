import Head from "next/head";

interface MetaProps {
    meta ?: {
        metaTitle?: string;
        metaDescription?: string;
        metaRobots?: string;
        ogTitle?: string;
        ogDescription?: string;
        ogUrl?: string;
        ogImage?: string;
        twitterTitle?: string;
        twitterDescription?: string;
        twitterImage?: string;
        twitterCard?: string;
    };
}

const Meta = ({ meta }: MetaProps) => {
    if (!meta) return null;

    return (
        <Head>
            <title>{meta.metaTitle || "Default Title"}</title>
            <meta name="description" content={meta.metaDescription || "Default description"} />
            <meta name="robots" content={meta.metaRobots || "index, follow"} />

            {/* Open Graph (Facebook) */}
            <meta property="og:title" content={meta.ogTitle || meta.metaTitle || "Default OG Title"} />
            <meta property="og:description" content={meta.ogDescription || meta.metaDescription || "Default OG Description"} />
            <meta property="og:url" content={meta.ogUrl || "https://example.com"} />
            <meta property="og:image" content={meta.ogImage || "/default-og-image.jpg"} />

            {/* Twitter Meta Tags */}
            <meta name="twitter:title" content={meta.twitterTitle || meta.metaTitle || "Default Twitter Title"} />
            <meta name="twitter:description" content={meta.twitterDescription || meta.metaDescription || "Default Twitter Description"} />
            <meta name="twitter:image" content={meta.twitterImage || "/default-twitter-image.jpg"} />
            <meta name="twitter:card" content={meta.twitterCard || "summary"} />
        </Head>
    );
};

export default Meta;