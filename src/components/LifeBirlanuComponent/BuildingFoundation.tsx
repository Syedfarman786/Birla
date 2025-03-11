import { LifeFoundation } from "@/services/types/lifeBirlaNuPageType";

interface IPropsLifeFoundation {
    lifeFoundation?: LifeFoundation
}

const BuildingFoundation = ({ lifeFoundation }: IPropsLifeFoundation) => {

    // console.log(lifeFoundation, "---------lifefoundation")


    if (!lifeFoundation?.status) return null;

    return (
        <section className="lg:mt-[80px] LifeAtBirlanuBanner">
            <div className="container_">
                <p className="text-center text-xl lg:mx-20 lg:w-[84%] mx-auto">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. In minima voluptatibus eius laudantium, itaque numquam. Pariatur a quos sed sunt. Accusantium odit aspernatur dolorum illum eum asperiores, adipisci consequatur ut? Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio explicabo delectus sequi ducimus eveniet doloribus porro veniam. Tempore, ipsa aliquid, quidem vel totam facilis ut possimus debitis enim pariatur ea.
                </p>
                <h3 className="text-center lg:mt-14 mt-5">{lifeFoundation?.heading}</h3>
                <div className="grid lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-3 xs:grid-cols-2 mt-10 EmployeeCardBorder">
                    {lifeFoundation?.insight.map((item, index) => {
                        const isLastRow = index >= lifeFoundation?.insight.length - (lifeFoundation?.insight.length % 3 || 3);
                        const isMiddleItem = (index % 3) === 1;

                        return (
                            <div style={{flexDirection: "column", padding: "23px 0", rowGap: "18px"}}
                                className={`
                                    pb-10 flex items-center  border-dashed sm:border-gray-400
                                    ${!isLastRow ? "sm:border-b-[1px dashed #000] xs:border-b-[1px]" : ""}
                                    ${isMiddleItem ? "xs:border-r-[1px] sm:border-x-[1px dashed #000]" : ""}
                                `}
                                key={index}
                            >
                                {item.title ? (
                                    <h4 className="font-extrabold text-center text-[--red-color]">{item.title}</h4>
                                ) : (
                                    <img src={item.image} className="w-100 h-[70px]" />
                                )}
                                <p className="text-center text-lg">{item.description}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    )
}

export default BuildingFoundation;