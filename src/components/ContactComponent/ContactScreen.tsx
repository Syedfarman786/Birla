"use client";
import React from 'react';
import AboutPagePagination from '../../components/AboutComponent/AboutPagePagination';
import ContactDetails from '../../components/ContactComponent/ContactDetails';
import OfficeAddress from '../../components/ContactComponent/OfficeAddress';
import ContactForm from '../../components/ContactComponent/ContactForm';
import { ContactUsPageData } from '@/services/types/contactPageType';
import "./style.css";
import AboutBanner from '@/components/AboutComponent/AboutBanner';

interface IPropsContactData {
    contactData: ContactUsPageData | null;
}


const ContactScreen = ({ contactData }: IPropsContactData) => {

    const breadcrumbData = [
        { label: "Home", href: "/" },
        { label: contactData?.banner.title }
    ];
    return (
        <>
            <AboutBanner heading={contactData?.banner.title} description={contactData?.banner.description} desktopImg={contactData?.banner.desktopBannerImage} mobileImg={contactData?.banner.mobileBannerImage} status={contactData?.banner.status} />
            <AboutPagePagination items={breadcrumbData} />
            <ContactDetails contactDetails={contactData?.contactInfo} />
            <OfficeAddress officeDetails={contactData?.officeInfo} />
            <ContactForm contactForm={contactData?.contactFormInfo} />
        </>
    );
}

export default ContactScreen;