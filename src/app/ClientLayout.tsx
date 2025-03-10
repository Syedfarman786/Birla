// "use client";
// import { useEffect, useState } from "react";
// import Header from "@/components/HeaderFooter/Header";
// import Footer from "@/components/HeaderFooter/Footer";
// import { PageService } from "@/services/api/endpoints/pageService";
// import { Settings } from "@/services/types/settingsType";

// export default function ClientLayout({ children }: { children: React.ReactNode }) {
//   const [settingsData, setSettingsData] = useState<Settings | null>(null);

//   const getSettingsData = async () => {
//     try {
//       const response = await PageService.getPageContent<Settings>("/setting");
//       console.log(response, "-----------response");
//       setSettingsData(response);
//     } catch (error) {
//       console.error("Error fetching settings data:", error);
//     }
//   };

//   useEffect(() => {
//     getSettingsData();
//   }, []);

//   return (
//     <>
//       <Header websiteLogo={settingsData?.data.websiteLogo} websiteLogo2={settingsData?.data.websiteLogo2} header={settingsData?.data.header} />
//       {children}
//       <Footer footer1={settingsData?.data.footer1} footer3={settingsData?.data.footer3} footerLogo={settingsData?.data.footerLogo} copyright={settingsData?.data.copyright} social={settingsData?.data.social} />
//     </>
//   );
// }

"use client";
import { useEffect, useState } from "react";
import Header from "@/components/HeaderFooter/Header";
import Footer from "@/components/HeaderFooter/Footer";
import { PageService } from "@/services/api/endpoints/pageService";
import { Settings } from "@/services/types/settingsType";
import Link from "next/link";
import "./globals.css";
import "../components/HeaderFooter/HeaderFooterCss.css";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [settingsData, setSettingsData] = useState<Settings | null>(null);
  // const [isLoading, setIsLoading] = useState(true);
  
  const getSettingsData = async () => {
    try {
      const response = await PageService.getPageContent<Settings>("/setting");
      // console.log(response, "-----------response");
      setSettingsData(response);
    } catch (error) {
      console.error("Error fetching settings data:", error);
    }
  };

  useEffect(() => {
    getSettingsData();
  }, []);

  // if (isLoading) {
  //   return <div>Loading...</div>; // Replace with a proper loading spinner
  // }

  return (
    <>
      <Header
        websiteLogo={settingsData?.data.websiteLogo}
        websiteLogo2={settingsData?.data.websiteLogo2}
        header={settingsData?.data.header}
      />
      <Link href={settingsData?.data.reachUsButtonLink || ""} className="fixes-label">
        {settingsData?.data.reachUsButtonName}
      </Link>
      {children}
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
    </>
  );
}