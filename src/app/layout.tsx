import type { Metadata } from "next";
import "./globals.css";
import "../components/HeaderFooter/HeaderFooterCss.css";
import { PageService } from "@/services/api/endpoints/pageService";
import { Settings } from "@/services/types/settingsType";
import Script from "next/script";
import ClientLayout from "./ClientLayout";
import Footer from "@/components/HeaderFooter/Footer";
import Header from "@/components/HeaderFooter/Header";
import Link from "next/link";
import PopUp from "@/components/HomeComponents/PopUp";
import WhatsAppIcon from "@/components/WhatsAppIcon";

// export const dynamic = 'force-dynamic';

// export async function generateMetadata(): Promise<Metadata> {
//   const isStaging = process.env.NEXT_PUBLIC_ENV === 'staging';

//   try {
//     const settings = await PageService.getPageContent<Settings>("/setting");
//     return {
//       title: settings.data?.websiteName || "BIRLANU",
//       icons: {
//         icon: settings.data?.favicon || "https://default-favicon.jpg",
//       },
//       robots: {
//         index: !isStaging,
//         follow: !isStaging,
//         "max-image-preview": "large",
//         "max-snippet": -1,
//         "max-video-preview": -1,
//       },
//     };
//   } catch (error) {
//     return {
//       title: "BIRLANU",
//       icons: {
//         icon: "https://default-favicon.jpg",
//       },
//       robots: {
//         index: !isStaging,
//         follow: !isStaging,
//         "max-image-preview": "large",
//         "max-snippet": -1,
//         "max-video-preview": -1,
//       },
//     };
//   }
// }

// export default async function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {

//   return (
//     <html lang="en">
//       <Script
//         id="gtm-script"
//         strategy="afterInteractive"
//         dangerouslySetInnerHTML={{
//           __html: `
//               (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
//               new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
//               j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
//               'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
//               })(window,document,'script','dataLayer','GTM-5JTCHBKZ');
//             `,
//         }}
//       />
//       <body>
//         <noscript>
//           <iframe
//             src="https://www.googletagmanager.com/ns.html?id=GTM-5JTCHBKZ"
//             height="0"
//             width="0"
//             style={{ display: 'none', visibility: 'hidden' }}>
//           </iframe>
//         </noscript>
//         <ClientLayout>
//           {children}
//         </ClientLayout>
//       </body>
//     </html>
//   );
// }

// import Script from 'next/script';
// import Link from 'next/link';
// import PageService from '@/services/PageService'; // adjust import
// import Header from '@/components/Header'; // adjust paths
// import Footer from '@/components/Footer';
// import PopUp from '@/components/PopUp';
// import ClientLayout from './ClientLayout'; // assuming same folder
// import { Metadata } from 'next';

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const isStaging = process.env.NEXT_PUBLIC_ENV === "staging";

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
  const settingsData = await PageService.getPageContent<Settings>("/setting");

  return (
    <html lang="en">
      <head>
        <Script
          id="google-tag-manager"
          strategy="afterInteractive" // Loads after the page becomes interactive
        >
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-N734SN73');
          `}
        </Script>

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-17085892918"
          strategy="afterInteractive"
        />
        <Script
          id="google-ads"
          strategy="afterInteractive"
        >
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17085892918');
          `}
        </Script>

        {/* Meta Pixel Code (Facebook) */}
        <Script id="facebook-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '1431517818204401');
            fbq('track', 'PageView');
          `}
        </Script>
      </head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-N734SN73"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>

        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1431517818204401&ev=PageView&noscript=1"
          />
        </noscript>

        {/* SERVER COMPONENTS */}
        <Header
          websiteLogo={settingsData?.data.websiteLogo}
          websiteLogo2={settingsData?.data.websiteLogo2}
          header={settingsData?.data.header}
        />
        {/* <Link
          href={settingsData?.data.reachUsButtonLink || ""}
          className="fixes-label"
        >
          {settingsData?.data.reachUsButtonName}
        </Link> */}

        <WhatsAppIcon whatsapp={settingsData?.data?.social?.whatsapp} />

        <PopUp settingsData={settingsData} />

        {/* CLIENT COMPONENTS (like cookie popup) */}
        <ClientLayout>{children}</ClientLayout>

        {/* FOOTER */}
        <Footer
          footer1={settingsData?.data.footer1}
          footer3={settingsData?.data.footer3}
          footerLogo={settingsData?.data.footerLogo}
          copyright={settingsData?.data.copyright}
          social={settingsData?.data.social}
          footerDescription={settingsData?.data.footerDescription}
          footerAddress={settingsData?.data.footerAddress}
          mailAddress={settingsData?.data.mailAddress}
          mobileNumber={settingsData?.data.mobileNumber}
          tollFreeNumber={settingsData?.data.tollFreeNumber}
        />
      </body>
    </html>
  );
}
