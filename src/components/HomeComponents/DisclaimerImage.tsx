import { AnnouncementBanner } from '@/services/types/homePageTypes';
import React, { useEffect, useState } from 'react';

interface IPropsDisclaimerBanner {
    homeDisclaimerData ?: AnnouncementBanner
}

const ImageDisclaimer = ({homeDisclaimerData} : IPropsDisclaimerBanner) => {
    const [isMobile, setIsMobile] = useState<boolean>(false);
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const handleResize = () => setIsMobile(window.innerWidth <= 768);

            setIsMobile(window.innerWidth <= 768);

            window.addEventListener('resize', handleResize);
            return () => window.removeEventListener('resize', handleResize);
        }
    }, []);
    return (
        <div className="w-full flex flex-col">
            <div className="w-full relative">
                {isMobile ? (
                    <img
                        src={homeDisclaimerData?.mobileBanner}
                        alt="altText"
                        className="object-cover object-center h-full w-full"
                    />
                ) : (
                    <img
                        src={homeDisclaimerData?.desktopBanner}
                        alt="altText"
                        className="object-cover object-center"
                    />
                )}
            </div>
        </div>
    );
};

export default ImageDisclaimer;