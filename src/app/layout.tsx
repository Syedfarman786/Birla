import type { Metadata } from "next";
import "./globals.css";
import "../components/HeaderFooter/HeaderFooterCss.css";
import { PageService } from "@/services/api/endpoints/pageService";
import { Settings } from "@/services/types/settingsType";
import Script from "next/script";
import ClientLayout from "./ClientLayout";

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const isStaging = process.env.NEXT_PUBLIC_ENV === 'staging';

  try {
    const settings = await PageService.getPageContent<Settings>("/setting");
    return {
      title: settings.data?.websiteName || "BIRLANU",
      icons: {
        icon: settings.data?.favicon || "https://default-favicon.jpg",
      },
      robots: {
        index: !isStaging,
        follow: !isStaging,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    };
  } catch (error) {
    return {
      title: "BIRLANU",
      icons: {
        icon: "https://default-favicon.jpg",
      },
      robots: {
        index: !isStaging,
        follow: !isStaging,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    };
  }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <html lang="en">
      <Script
        id="gtm-script"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-5JTCHBKZ');
            `,
        }}
      />
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5JTCHBKZ"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}>
          </iframe>
        </noscript>
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}