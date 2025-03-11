import { OfficeInfo } from "@/services/types/contactPageType";
import Link from "next/link";
import { title } from "process";

interface IPropsOfficeDetails {
    officeDetails?: OfficeInfo[]
}

const OfficeAddress = ({ officeDetails }: IPropsOfficeDetails) => {

    // console.log(officeDetails, "---------officeDetail");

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
                        {/* <button className="bg-[#f3888c] px-6 py-4 text-white mb-6">
                            <a href={item.map} className="flex items-center justify-center">
                                View on Map
                                <svg xmlns="http://www.w3.org/2000/svg" width="15.333" height="15.333" viewBox="0 0 15.333 15.333">
                                    <g id="noun-arrow-top-right-1916299" transform="translate(-6.808 -7)">
                                        <path id="Path_735" data-name="Path 735" d="M8.935,7.752a.752.752,0,0,0,.752.752h9.885L7.028,21.049a.752.752,0,0,0,1.064,1.064L20.636,9.568v9.885a.752.752,0,0,0,1.5,0V7.752A.752.752,0,0,0,21.389,7H9.687A.752.752,0,0,0,8.935,7.752Z" transform="translate(0)" fill="#fff" />
                                    </g>
                                </svg>
                            </a>
                        </button> */}
                        <div className="relative">
                            <img src={item.image} className="w-[100%] lg:h-[392px] h-[240px]" alt="Corporate Office" />
                            <Link href={item.map} target={item.map ? "_blank" : "_self"}
                            rel={item.map ? "noopener noreferrer" : undefined}>
                                <img src="img/map-img.png" className="mapBtn" alt="" />
                            </Link>
                        </div>
                        {/* <div className="mapBtnImageSec">
                            <a href="#">
                                <img src=c"img/map-img.png" alt="" />
                            </a>
                        </div> */}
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