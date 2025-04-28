import React, { useEffect, useState } from 'react';

const ImageDisclaimer = () => {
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
            <div className="w-full relative xs:h-[235px] md:h-[250px] lg:h-[350px]">
                {isMobile ? (
                    <img
                        src='img/disclaimer-mobile.jpg'
                        alt="altText"
                        className="object-cover object-center h-full w-full"
                    />
                ) : (
                    <img
                        src='img/disclaimer-web.jpg'
                        alt="altText"
                        className="object-cover object-center"
                    />
                )}
            </div>
        </div>
    );
};

export default ImageDisclaimer;