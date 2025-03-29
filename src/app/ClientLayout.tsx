"use client";
import { useEffect, useState } from "react";
import Header from "@/components/HeaderFooter/Header";
import Footer from "@/components/HeaderFooter/Footer";
import { PageService } from "@/services/api/endpoints/pageService";
import { Settings } from "@/services/types/settingsType";
import Link from "next/link";
import "./globals.css";
import "../components/HeaderFooter/HeaderFooterCss.css";
// import type { Metadata } from "next";
import Head from "next/head";
import PopUp from "@/components/HomeComponents/PopUp";
import AlertPopUp from "@/components/HomeComponents/AlertPopUp";

// let titleData: Settings | any = {};

// export const metadata: Metadata = {
//   title: titleData?.data?.websiteName,
//   icons:{icon:titleData?.data?.favicon},
// };

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [settingsData, setSettingsData] = useState<Settings | null>(null);
  const [showCookieAlert, setShowCookieAlert] = useState(false);
  // const [isLoading, setIsLoading] = useState(true);
  
  const getSettingsData = async () => {
    try {
      const response = await PageService.getPageContent<Settings>("/setting");
      // console.log(response, "-----------response");
      // titleData = response;
      setSettingsData(response);
    } catch (error) {
      console.error("Error fetching settings data:", error);
    }
  };

  const getCookie = (name: string) => {
    const cookies = document.cookie.split('; ');
    const cookie = cookies.find((row) => row.startsWith(`${name}=`));
    return cookie ? cookie.split('=')[1] : null;
  };
  
  useEffect(() => {
    getSettingsData();

    const userConsent = getCookie('userConsent');

    const consent = localStorage.getItem('userConsent');

    if(!userConsent){

      if (consent === 'accepted' || consent === 'rejected') {
        setShowCookieAlert(false);
      } else {
        const timer = setTimeout(() => {
          setShowCookieAlert(true);
        }, 3000);
        // setShowCookieAlert(true);
        return () => clearTimeout(timer);
      }
      
    }
    return;
  }, []);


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

      <PopUp settingsData={settingsData} />

      {children}

      {showCookieAlert && <AlertPopUp showCookieAlert={showCookieAlert} setShowCookieAlert={setShowCookieAlert} />}
      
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

// "use client";
// import { useEffect, useState } from "react";
// import Header from "@/components/HeaderFooter/Header";
// import Footer from "@/components/HeaderFooter/Footer";
// import { PageService } from "@/services/api/endpoints/pageService";
// import { Settings } from "@/services/types/settingsType";
// import Link from "next/link";s
// import "./globals.css";
// import "../components/HeaderFooter/HeaderFooterCss.css";
// import PopUp from "@/components/HomeComponents/PopUp";

// export default function ClientLayout({ children }: { children: React.ReactNode }) {
//   const [settingsData, setSettingsData] = useState<Settings | null>(null);
//   // const [isLoading, setIsLoading] = useState(true);
  
//   const getSettingsData = async () => {
//     try {
//       const response = await PageService.getPageContent<Settings>("/setting");
//       // console.log(response, "-----------response");
//       setSettingsData(response);
//     } catch (error) {
//       console.error("Error fetching settings data:", error);
//     }
//   };

//   useEffect(() => {
//     getSettingsData();
//   }, []);

//   // pop js start
//   const [selected, setSelected] = useState("");
//   const options = ["General", "Support", "Sales", "Feedback"];

//   const [isOpen, setIsOpen] = useState(false);
  
//     const openPopup = (event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
//       event.preventDefault(); // Default redirection rokna
//       setIsOpen(true);
//     };
//     const closePopup = () => setIsOpen(false);
//   // pop js end

//   // if (isLoading) {
//   //   return <div>Loading...</div>; // Replace with a proper loading spinner
//   // }

//   return (
//     <>
//       <Header
//         websiteLogo={settingsData?.data.websiteLogo}
//         websiteLogo2={settingsData?.data.websiteLogo2}
//         header={settingsData?.data.header}
//       />
//       {/* <Link href={settingsData?.data.reachUsButtonLink || ""} className="fixes-label" onClick={openPopup}>
//         {settingsData?.data.reachUsButtonName}
//       </Link> */}
//       <Link href={settingsData?.data.reachUsButtonLink || ""} className="fixes-label" onClick={openPopup}>
//         {settingsData?.data.reachUsButtonName}
//       </Link>
//       {isOpen && (
//             <div 
//                 className="bg-[rgba(0,_0,_0,_0.7)] w-full h-[100%] fixed top-[0] flex justify-center items-center z-[9999999]"
//                 onClick={closePopup} 
//             >
//                 <div className="PopupSec bg-[#ece9e4] lg:w-[60%] w-[90%] mx-auto py-10 px-2 relative" onClick={(e) => e.stopPropagation()}>
//                     <div 
//                         className="closeIcon cursor-pointer bg-[#a59186] text-white flex justify-center items-center w-[30px] h-[30px] rounded-[100%] border border-[#a59186] absolute top-[-9px] right-[-9px]"
//                         onClick={closePopup}
//                     >
//                         <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                             <line x1="18" y1="6" x2="6" y2="18" />
//                             <line x1="6" y1="6" x2="18" y2="18" />
//                         </svg>
//                     </div>
//                     <div className="container_">
//                         <h2 className="text-[36px] text-[#a59186] mb-2 text-center">Write to us</h2>
//                         <p className="lg:text-[21px] text-[17px] text-[#000] text-center mb-8">Please fill out the form and <br /> our representative will contact you within 24hrs</p>
//                         <form>
//                             <div className="PopupInnerField grid lg:grid-cols-2 grid-cols-1 lg:gap-y-8 gap-y-5 gap-x-10">
//                                 <input type="text" placeholder="Name" className="bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] rounded-[4px]" />
//                                 <input type="text" placeholder="Phone" className="bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] rounded-[4px]" />
//                                 <input type="text" placeholder="Email" className="bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] rounded-[4px]" />
//                                 <div className="relative w-full">
//                                     {/* <select className="w-full bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] rounded-[4px]">
//                                         <option>Enquiry type</option>
//                                         <option>Enquiry type2</option>
//                                         <option>Enquiry type3</option>
//                                     </select>
//                                     <span className="selectCustomArrow absolute right-[0] top-[0] w-[40px] h-[100%] rounded-[0_4px_4px_0] flex justify-center items-center bg-[#a59186]">
//                                         <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//                                             <rect width="24" height="24" fill="#A08F86" />
//                                             <polygon points="12,16 6,10 18,10" fill="#f9f9f9" />
//                                         </svg>
//                                     </span> */}
//                                     <select
//                                       className="w-full bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] focus:outline-none  rounded-[4px] appearance-none"
//                                       value={selected}
//                                       onChange={(e) => setSelected(e.target.value)}
//                                     >
//                                       <option value="" disabled>Enquiry type</option>
//                                       {options.map((option) => (
//                                         <option key={option} value={option}>
//                                           {option}
//                                         </option>
//                                       ))}
//                                     </select>
//                                     <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none bg-[#a59186] rounded-r-md">
//                                     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//                                             <rect width="24" height="24" fill="#A08F86" />
//                                             <polygon points="12,16 6,10 18,10" fill="#f9f9f9" />
//                                         </svg>
//                                     </div>
//                                 </div>
//                             </div>
//                             <textarea placeholder="Your query" className="bg-[#f9f9f9] text-[#999999] resize-none w-full h-[100px] text-[17px] lg:mt-9 mt-6 py-[7px] px-[18px] rounded-[8px]"></textarea>
//                             <div className="PopupBtns mt-5 flex items-center gap-10">
//                                 <button className="bg-[#f3888c] text-[16px] px-5 py-1 text-white font-bold mt-4 border border-[#f3888c] transition-all duration-500 ease-linear hover:bg-white hover:border-[#f3888c] hover:text-red-500" style={{letterSpacing:'1px'}}>Submit</button>
//                                 <button type="button" className="px-5 py-1 text-[#000] font-bold text-[16px] mt-4 border border-[#f3888c] transition-all duration-500 ease-linear hover:bg-white hover:border-[#f3888c] hover:text-red-500" onClick={closePopup}>Cancel</button>
//                             </div>
//                         </form>
//                     </div>
//                 </div>
//             </div>
//         )}
//       {children}
//       <Footer
//         footer1={settingsData?.data.footer1}
//         footer3={settingsData?.data.footer3}
//         footerLogo={settingsData?.data.footerLogo}
//         copyright={settingsData?.data.copyright}
//         social={settingsData?.data.social}
//         footerDescription={settingsData?.data.footerDescription}
//         footerAddress={settingsData?.data.footerAddress}
//         mailAddress={settingsData?.data.mailAddress}
//         mobileNumber={settingsData?.data.mobileNumber}
//         tollFreeNumber={settingsData?.data.tollFreeNumber}
//       />
//       <PopUp />
//     </>
//   );
// }
