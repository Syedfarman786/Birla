import React from "react";

interface CommitteBannerProps {
    heading ?: string;
}

const CommitteBanner = ({ heading } : CommitteBannerProps) => {
    return (
       <>
       <div className="committee-banner">
            <div className="committe-banner-content">
                <h1>{heading}</h1>
            </div>
       </div>
       </> 
    );
}

export default CommitteBanner;