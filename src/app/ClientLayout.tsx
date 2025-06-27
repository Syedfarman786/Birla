"use client";
import { useEffect, useState } from "react";
// import Header from "@/components/HeaderFooter/Header";
// import Footer from "@/components/HeaderFooter/Footer";
// import { PageService } from "@/services/api/endpoints/pageService";
// import { Settings } from "@/services/types/settingsType";
// import Link from "next/link";
// import "./globals.css";
// import "../components/HeaderFooter/HeaderFooterCss.css";
// import PopUp from "@/components/HomeComponents/PopUp";
import AlertPopUp from "@/components/HomeComponents/AlertPopUp";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // const [settingsData, setSettingsData] = useState<Settings | null>(null);
  const [showCookieAlert, setShowCookieAlert] = useState(false);

  // const getSettingsData = async () => {
  //   try {
  //     const response = await PageService.getPageContent<Settings>("/setting");
  //     setSettingsData(response);
  //   } catch (error) {
  //     console.error("Error fetching settings data:", error);
  //   }
  // };

  const getCookie = (name: string) => {
    const cookies = document.cookie.split("; ");
    const cookie = cookies.find((row) => row.startsWith(`${name}=`));
    return cookie ? cookie.split("=")[1] : null;
  };

  useEffect(() => {
    // getSettingsData();

    const userConsent = getCookie("userConsent");

    const consent = localStorage.getItem("userConsent");

    if (!userConsent) {
      if (consent === "accepted" || consent === "rejected") {
        setShowCookieAlert(false);
      } else {
        const timer = setTimeout(() => {
          setShowCookieAlert(true);
        }, 3000);
        return () => clearTimeout(timer);
      }
    }
    return;
  }, []);

  return (
    <>
      {/* <Header
        websiteLogo={settingsData?.data.websiteLogo}
        websiteLogo2={settingsData?.data.websiteLogo2}
        header={settingsData?.data.header}
      />
      <Link href={settingsData?.data.reachUsButtonLink || ""} className="fixes-label">
        {settingsData?.data.reachUsButtonName}
      </Link>

      <PopUp settingsData={settingsData} /> */}

      {children}

      {showCookieAlert && (
        <AlertPopUp
          showCookieAlert={showCookieAlert}
          setShowCookieAlert={setShowCookieAlert}
        />
      )}

      {/* <Footer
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
      /> */}
    </>
  );
}
