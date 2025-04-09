import ContactScreen from "@/components/ContactComponent/ContactScreen";
import { PageService } from "@/services/api/endpoints/pageService";
import { ContactUsPageData } from "@/services/types/contactPageType";


export async function generateMetadata() {
    try {
      const homePageData = await PageService.getPageContent<ContactUsPageData>("contact-us");
      const canonicalUrl = `https://birlanu.com/contact-us`;
      return {
        title: homePageData?.meta?.metaTitle || "Default Title",
        description: homePageData?.meta?.metaDescription || "Default description",
        // robots: homePageData?.meta?.metaRobots || "index, follow",
        openGraph: {
          title: homePageData?.meta?.ogTitle || homePageData?.meta?.metaTitle || "Default OG Title",
          description: homePageData?.meta?.ogDescription || homePageData?.meta?.metaDescription || "Default OG Description",
          url: homePageData?.meta?.ogUrl || "https://example.com",
          images: [{
            url: homePageData?.meta?.ogImage || "/default-og-image.jpg",
          }],
        },
        twitter: {
          title: homePageData?.meta?.twitterTitle || homePageData?.meta?.metaTitle || "Default Twitter Title",
          description: homePageData?.meta?.twitterDescription || homePageData?.meta?.metaDescription || "Default Twitter Description",
          images: homePageData?.meta?.twitterImage || "/default-twitter-image.jpg",
          card: homePageData?.meta?.twitterCard || "summary",
        },
        alternates: {
          canonical: canonicalUrl,
        },
        // ... other metadata fields
      };
    } catch (error) {
      return {
        title: "Default Title",
        description: "Default description",
      };
    }
  }
  
  export default async function ContactUsPage() {
    
    return <ContactScreen />
  }

// const ContactUsPage = () => {

//     const [contactPageData, setContactPageData] = useState<ContactUsPageData | null>(null)

//     const getContactData = async() => {
//         const response = await PageService.getPageContent<ContactUsPageData>("/contact-us");
//         // console.log(response, "----------contact")
//         setContactPageData(response);
//     }

//     useEffect(() => {
//         getContactData();
//     }, [])


//     const breadcrumbData = [
//         { label: "Home", href: "/" },
//         { label: contactPageData?.banner.title }
//     ];
//     return (
//         <>
//             <AboutBanner heading={contactPageData?.banner.title} description={contactPageData?.banner.description} desktopImg={contactPageData?.banner.desktopBannerImage} mobileImg={contactPageData?.banner.mobileBannerImage} status={contactPageData?.banner.status} />
//             <AboutPagePagination items={breadcrumbData} />
//             {/* <Link href="#" className="fixes-label">
//                 Reach Us
//             </Link> */}
//             <ContactDetails contactDetails={contactPageData?.contactInfo} />
//             <OfficeAddress officeDetails={contactPageData?.officeInfo} />
//             <ContactForm contactForm={contactPageData?.contactFormInfo} />
//         </>
//     );
// }

// export default ContactUsPage;