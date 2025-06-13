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
        {feature.features.length > 0 && (
          <div className="flex justify-between text-center features-card-sec">
            {feature.features.map((item: any, index) => {
              return (
                <div key={index}>
                  <img src={item.image} alt="" className="m-auto" />
                  <p>{item.title}</p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Features;
