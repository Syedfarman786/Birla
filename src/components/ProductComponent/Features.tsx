import { ProductFeatures } from "@/services/types/productDetailType";
import React from "react";

interface IPropsProductFeature {
    feature: ProductFeatures;
}

const Features = ({ feature }: IPropsProductFeature) => {
    return (
        <section className="state-sec-main ProductDetailFeatures">
            <div className="container_">
                <h2 className="text-center mb-[24px] uppercase">{feature.heading}</h2>
                <div className="flex justify-between text-center features-card-sec">
                    {feature.features.map((item : any, index) => {
                        return (
                            <div key={index}>
                                <img src={item.image} alt="" className="m-auto" />
                                <p>{item.title}</p>
                            </div>
                        )
                    })}
                    {/* <div>
                        <img src="/img/feature-icon1.png" alt="" className="m-auto" />
                        <p>Heat resistant</p>
                    </div>
                    <div>
                        <img src="/img/feature-icon2.png" alt="" className="m-auto" />
                        <p>Fire resistant</p>
                    </div>
                    <div>
                        <img src="/img/feature-icon3.png" alt="" className="m-auto" />
                        <p>Thermal insulation</p>
                    </div>
                    <div>
                        <img src="/img/feature-icon4.png" alt="" className="m-auto" />
                        <p>Sound resistant</p>
                    </div>
                    <div>
                        <img src="/img/feature-icon5.png" alt="" className="m-auto" />
                        <p>No water impermeable</p>
                    </div>
                    <div>
                        <img src="/img/feature-icon6.png" alt="" className="m-auto" />
                        <p>UV Protection</p>
                    </div> */}
                </div>
            </div>
        </section>
    );
}

export default Features;