import ThankYouScreen from "@/components/ThankYouComponent/ThankYouScreen";

export function generateMetadata() {
  const canonicalUrl = `https://birlanu.com/thank-you`;
  return {
    title: "Thank You",
    description: "Thank you for your submission!",
    // robots: homePageData?.meta?.metaRobots || "index, follow",
    openGraph: {
      title: "Thank You - BirlaNu",
      description: "Thank you for your submission!",
      url: "https://birlanu.com",
      images: [
        {
          url: "/default-og-image.jpg",
        },
      ],
    },
    twitter: {
      title: "Thank You",
      description: "Thank you for your submission!",
      images: "/default-twitter-image.jpg",
      card: "summary",
    },
    alternates: {
      canonical: canonicalUrl,
    },
  };
}

function Thankyou() {
  return <ThankYouScreen />;
}

export default Thankyou;
