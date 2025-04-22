import { OfficeInfo } from "@/services/types/contactPageType";
import Link from "next/link";
import { title } from "process";

interface IPropsOfficeDetails {
    officeDetails?: OfficeInfo[]
}

const OfficeAddress = ({ officeDetails }: IPropsOfficeDetails) => {

    const officeData = [
        { title: "Corporate Office", description: `BirlaNu Limited (formerly known as HIL Limited) 6th Floor, 25, Barakhamba Rd, Connaught Place, New Delhi, Delhi 110001`, url: "img/core-img.png" },
        { title: "Registered Office", description: ` BirlaNu Limited (formerly known as HIL Limited) Office No 1 & 2, Level 7, SLN Terminus, SY No 133, Near Botanical Garden, Gachibowli, Hyderabad - 500032, Telangana, India`, url: "img/core-img.png" }
    ]

    if(!officeDetails?.length) return null;

    return (
        <section className="container_ flex justify-between ContactCorporateSec">
            {officeDetails?.map((item, index) => {
                if(!item.status) return null;
                return (
                    <div key={index} className="relative w-[45%] flex flex-col items-center CorporateCard">
                        <h5 className="text-center mb-2">{item.heading}</h5>
                        <p className="w-[55%] h-[20%] text-center mb-4">
                            {item.address}
                        </p>
                        <div className="relative">
                            <img src={item.image} className="w-[100%] lg:h-[392px] h-[240px]" alt="Corporate Office" />
                            <Link href={item.map} target={item.map ? "_blank" : "_self"}
                            rel={item.map ? "noopener noreferrer" : undefined}>
                                <img src="img/map-img.png" className="mapBtn" alt="" />
                            </Link>
                        </div>
                        {index < officeData.length - 1 && (
                            <div className="absolute top-0 right-[-65px] w-[1px] bg-gray-300 h-full" />
                        )}
                    </div>
                );
            })}
        </section>

    );
}

export default OfficeAddress;                