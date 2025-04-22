"use client";
import React, { useState } from "react";
import Link from "next/link";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { InvestorGovernance } from "@/services/types/investorPageType";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { faChevronUp } from "@fortawesome/free-solid-svg-icons";


const tabs = [
    { id: 'tab1', label: 'Corporate Overview' },
    { id: 'tab2', label: 'Board of Directors & its Committees' },
    { id: 'tab3', label: 'Disclosurs Under Regulatio 46' },
    { id: 'tab4', label: 'Other Disclosures' },
    { id: 'tab5', label: 'Investor Contact' }
];

interface IPropsGovernance {
    governanceData?: InvestorGovernance
}

const CorporateGovernance = ({ governanceData }: IPropsGovernance) => {
    const [activeTab, setActivetab] = useState(0);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const handleTabSelect = (tab: any, index: any) => {
        setIsDropdownOpen(false);
        setActivetab(index);
        console.log(index);
    };

    if (!governanceData?.status) return null;

    return (
        <>
            <section className="componay-profile-sec company-sec-for-desktop AboutUsPageMainProfileSec CorporateGovernance" style={{ padding: "7% 0 6% 0", margin: 0 }}>
                <div className="container_">
                    <h3>{governanceData?.heading}</h3>
                    <div className={`company-tab-heading ${governanceData?.category.length < 3 ? "!justify-start" : "!justify-center"} for-desktop`}>
                        {governanceData?.category.map((item, index) => {
                            return (
                                <Link key={index} href="javascript:void(0)" className={`tab-icon-for-slides ${activeTab == index ? 'active' : ''}`} onClick={() => setActivetab(index)} style={{ fontSize: "var(--font-16px)" }} >{item.title}</Link>
                            )
                        })}
                    </div>
                    <div className="company-tab-heading for-mobile">
                        <Link href="javascript:void(0)" className="active tab-icon-for-slides" onClick={toggleDropdown}>
                            {governanceData?.category[activeTab]?.title}
                            <FontAwesomeIcon icon={isDropdownOpen ? faChevronUp : faChevronDown} />
                        </Link>
                        {isDropdownOpen && (
                            <div className="tab-heading-slides">
                                <div className="tab-heading-slides-inner">
                                    {governanceData?.category.map((item, index) => (
                                        index !== activeTab && (
                                            <Link key={index} href="javascript:void(0)" onClick={() => handleTabSelect(tabs,index)}>
                                                {item.title}
                                            </Link>
                                        )
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                <div className="container_ company-tab-content-sec max-w-[100%] my-auto mx-[5%]">
                    <div className="company-content-slides !border-none" key={activeTab}>
                        {governanceData?.category.map((category, index) => (
                            <div
                                key={category.id}
                                className={`company-content-slides-main second-tab-mobile-main ${activeTab === index ? "active" : ""
                                    }`}
                                id={`tab${index + 1}`}
                            >
                                <div className="disclosure-container">
                                    {/* @ts-ignore */}
                                    {governanceData?.data[category.title]?.map((item: any, itemIndex: number) => (
                                        <div key={itemIndex} className="flex items-center gap-3">
                                            <Link href={item.link.startsWith("https") ? item.link : `/investor/${item.link}`}
                                                target={item.link.startsWith("https") ? "_blank" : "_self"}
                                                rel={item.link.startsWith("https") ? "noopener noreferrer" : undefined}>
                                                <p style={{ fontFamily: "var(--AvenirLTStd-Heavy)" }}>
                                                    {item.title}
                                                </p>
                                            </Link>
                                            <img src="/arrow.svg" className="w-3" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section >
        </>
    );
}

export default CorporateGovernance;