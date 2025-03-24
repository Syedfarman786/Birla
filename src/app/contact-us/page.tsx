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

const ContactUsPage = () => {

    const [contactPageData, setContactPageData] = useState<ContactUsPageData | null>(null)

    const getContactData = async() => {
        const response = await PageService.getPageContent<ContactUsPageData>("/contact-us");
        // console.log(response, "----------contact")
        setContactPageData(response);
    }

    useEffect(() => {
        getContactData();
    }, [])


    const breadcrumbData = [
        { label: "Home", href: "/" },
        { label: contactPageData?.banner.title }
    ];
    return (
        <>
            <AboutBanner heading={contactPageData?.banner.title} description={contactPageData?.banner.description} desktopImg={contactPageData?.banner.desktopBannerImage} mobileImg={contactPageData?.banner.mobileBannerImage} status={contactPageData?.banner.status} />
            <AboutPagePagination items={breadcrumbData} />
            {/* <Link href="#" className="fixes-label">
                Reach Us
            </Link> */}
            <ContactDetails contactDetails={contactPageData?.contactInfo} />
            <OfficeAddress officeDetails={contactPageData?.officeInfo} />
            <ContactForm contactForm={contactPageData?.contactFormInfo} />
        </>
    );
}

export default ContactUsPage;