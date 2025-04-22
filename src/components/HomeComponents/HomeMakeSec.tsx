import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronUp, faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { About } from "@/services/types/homePageTypes";

interface IPropsHomeMake {
    homeMakeData?: About;
}

const CompanyProfile = ({ homeMakeData }: IPropsHomeMake) => {
    const [activeTab, setActiveTab] = useState(0);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const handleResize = () => setIsMobile(window.innerWidth <= 768);
            handleResize();
            window.addEventListener('resize', handleResize);
            return () => window.removeEventListener('resize', handleResize);
        }
    }, []);

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const handleTabSelect = (index: number) => {
        setActiveTab(index);
        setIsDropdownOpen(false);
    };

    if (!homeMakeData?.status) return null;

    return (
        <section className="componay-profile-sec company-sec-for-desktop AboutUsPageMainProfileSec HomeMakeSec">
            <div className="container_">
                <div className="MakeSecTopContent">
                    <h3 className="for-desktops">{homeMakeData.heading}</h3>
                    <div className="what-makes-us-description" dangerouslySetInnerHTML={{ __html: homeMakeData.sectionDescription }} />
                    
                    <div className={`make-top-img-sec ${homeMakeData.awardImages.length >= 4 ? '!grid-cols-5 !w-full' : ''}`}>
                        {homeMakeData.awardImages.map((image : any, index : any) => (
                            <img src={image} alt="" key={index} />
                        ))}
                    </div>
                </div>
            </div>

            <div className="company-tab-heading for-desktop">
                {homeMakeData.sections.map((item : any, index : any) => (
                    <Link key={index} href="javascript:void(0)" className={`tab-icon-for-slides ${activeTab === index ? 'active' : ''}`} onClick={() => setActiveTab(index)}>
                        {item.name}
                    </Link>
                ))}
            </div>

            <div className="company-tab-heading for-mobile">
                <Link href="javascript:void(0)" className="active tab-icon-for-slides" onClick={toggleDropdown}>
                    {homeMakeData.sections[activeTab].name}
                    <FontAwesomeIcon icon={isDropdownOpen ? faChevronUp : faChevronDown} />
                </Link>
                {isDropdownOpen && (
                    <div className="tab-heading-slides bg-white">
                        <div className="tab-heading-slides-inner">
                            {homeMakeData.sections.map((item : any, index : number) => (
                                index !== activeTab && (
                                    <Link key={index} href="javascript:void(0)" className="grid" onClick={() => handleTabSelect(index)}>
                                        {item.name}
                                    </Link>
                                )
                            ))}
                        </div>
                    </div>
                )}
            </div>

            <div className="company-tab-content-sec">
                <div className="company-content-slides container_">
                    {homeMakeData.sections.map((tab : any, index : number) => (
                        <div key={index} className={`company-content-slides-main ${activeTab === index ? 'active' : ''}`} id={`tab${index + 1}`}>
                            {isMobile ? (
                                <div className="web-content-sec">
                                    <div className="webImg">
                                        <img src={tab.image} alt={tab.name} />
                                    </div>
                                    <div className="webContent">
                                        <p dangerouslySetInnerHTML={{ __html: tab.description }} />
                                    </div>
                                </div>
                            ) : (
                                <div className="web-content-sec items-center gap-6">
                                    <div className="webContent flex-1">
                                        <div className="webContentSub" dangerouslySetInnerHTML={{ __html: tab.description }} />
                                    </div>
                                    <div className="webImg w-full h-[80%] flex items-center justify-center overflow-hidden">
                                        <img src={tab.image} alt={tab.name} className="w-full h-full object-cover" />
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CompanyProfile;