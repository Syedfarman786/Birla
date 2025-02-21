import React from "react";

interface IPropsWhoWeAre{
    className?:string;
}

const WhoWeAre = ({className} : IPropsWhoWeAre) => {
    return (
        <>
        <section className={`who-we-are-sec about-page-who-we-are-sec ${className}`}>
            <div className="container_">
                <h3 className="heading-for-mobile">WHO WE ARE?</h3>
                <div className="who-we-are-sec-inner">
                    <div className="who-we-are-left">
                        <h3>WHO WE ARE?</h3>
                        <p>BirlaNu, established in 1946, has been a trusted leader in home and building solutions for decades. As a flagship company of the CK Birla Group, an Indian multinational conglomerate with revenues exceeding $3 billion, BirlaNu upholds the group’s legacy of quality and innovation. We offer a diverse range of products that cater to the evolving needs of builders and homeowners.</p>
                        <p>Our strong R&D capabilities, coupled with state-of-the-art manufacturing facilities, enable us to deliver cutting-edge solutions that are both sustainable and durable. With a global distribution network spanning over 80 countries, we are proud to bring our expertise and exceptional products to customers worldwide. </p>
                    </div>
                    <div className="who-we-are-right">
                        <img src="/img/who-we-are2.png" />
                        <img src="/img/who-we-are1.png" />
                    </div>
                </div>
            </div>
        </section>
        </>
    );
}

export default WhoWeAre;