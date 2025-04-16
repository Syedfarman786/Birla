"use client";
import React, { useEffect, useState } from 'react';
import AboutPagePagination from '../../components/AboutComponent/AboutPagePagination';
import ContactDetails from '../../components/ContactComponent/ContactDetails';
import OfficeAddress from '../../components/ContactComponent/OfficeAddress';
import ContactForm from '../../components/ContactComponent/ContactForm';
import Link from 'next/link';
import ContactBanner from "../../components/ContactComponent/ContactBanner";
import { PageService } from '@/services/api/endpoints/pageService';
import { ContactUsPageData } from '@/services/types/contactPageType';
import "../../components/ContactComponent/style.css";
import AboutBanner from '@/components/AboutComponent/AboutBanner';
import { usePageContent } from '@/utils/hooks/usePageContent';
import NotFound from '@/app/[...not-found]/page';

interface IPropsContactData {
  contactData : ContactUsPageData | null;
}


const ContactScreen = ({contactData} : IPropsContactData) => {

    // const { data } = usePageContent("/contact-us");
    // const [contactPageData, setContactPageData] = useState<ContactUsPageData | null>(null)

    // const getContactData = async() => {
    //     const response = await PageService.getPageContent<ContactUsPageData>("/contact-us");
    //     // console.log(response, "----------contact")
    //     setContactPageData(response);
    // }

    // useEffect(() => {
    //     getContactData();
    // }, [])


    const breadcrumbData = [
        { label: "Home", href: "/" },
        { label: contactData?.banner.title }
    ];
    return (
        <>
            {/* {notFound ? NotFound : (
                <> */}
                    <AboutBanner heading={contactData?.banner.title} description={contactData?.banner.description} desktopImg={contactData?.banner.desktopBannerImage} mobileImg={contactData?.banner.mobileBannerImage} status={contactData?.banner.status} />
                    <AboutPagePagination items={breadcrumbData} />
                    {/* <Link href="#" className="fixes-label">
                Reach Us
                </Link> */}
                    <ContactDetails contactDetails={contactData?.contactInfo} />
                    <OfficeAddress officeDetails={contactData?.officeInfo} />
                    <ContactForm contactForm={contactData?.contactFormInfo} />
                {/* </>
            )} */}
        </>
    );
}

export default ContactScreen;