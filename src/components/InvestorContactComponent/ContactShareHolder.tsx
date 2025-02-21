import { InvestorSection1 } from "@/services/types/investorContactPageType";

interface IPropsShareHolder {
    shareHolderData?: InvestorSection1
}

const ContactShareHolder = ({ shareHolderData }: IPropsShareHolder) => {

    // console.log(shareHolderData, "-----------shareHolderData");

    return (
        <section>
            <div className="container_">
                <div className="lg:my-[4%]">
                    <h2 className="text-center text-[24px]">
                        {shareHolderData?.heading}
                    </h2>
                </div>
                {shareHolderData?.investors.map((item,index) => {

                    return (
                        <div className="bg-white mb-10 shadow-[0px_5px_15px_rgba(0,0,0,0.35)] lg:p-10 lg:flex lg:gap-20 xs:p-5 xs:mt-5 xs:items-center xs:px-4" key={index}>
                            <img src={item.thumbnail} className="lg:w-[10%] xs:w-[30%] xs:m-auto" />
                            <div>
                                <p className="text-[22px] text-[#363636] mt-5">{item.name}</p>
                                <p className="text-[15px] text-[#363636] mt-2">{item.address}</p>
                                <div className="lg:flex lg:gap-6 lg:mt-5 xs:mt-4 items-center xs:gap-4">
                                    <div className="flex gap-4 xs:mt-2">
                                        <img src="/img/noun-phone.png" className="w-[20px] h-[18px]" />
                                        <p className="text-[#363636]">{item.phone1}, {item.phone2}</p>
                                    </div>
                                    <div className="flex gap-4 xs:mt-2">
                                        <img src="/img/noun-email.png" className="w-[20px] h-[18px] lg:ml-14" />
                                        <p className="text-[#363636]">{item.email1}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )
                })}
                {/* <div className="bg-white shadow-[0px_5px_15px_rgba(0,0,0,0.35)] lg:p-10 lg:flex lg:gap-20 xs:p-5 xs:mt-5 xs:items-center xs:px-4">
                    <img src="/img/noun-user.png" className="lg:w-[10%] xs:w-[30%] xs:m-auto" />
                    <div>
                        <p className="text-[22px] text-[#363636] mt-5">Ms. Nidhi Bisaria</p>
                        <p className="text-[15px] text-[#363636] mt-2">Company secretory & compliance officer and nodal officer 6th floor, Birla Tower, 25 Barakhamba Road,<br /> New Delhi-110001</p>
                        <div className="lg:flex lg:gap-6 lg:mt-5 xs:mt-4 items-center xs:gap-4">
                            <div className="flex gap-4 xs:mt-2">
                                <img src="/img/noun-phone.png" className="w-[20px] h-[18px]" />
                                <p className="text-[#363636]">+91-011-42092100, 8977754654</p>
                            </div>
                            <div className="flex gap-4 xs:mt-2">
                                <img src="/img/noun-email.png" className="w-[20px] h-[18px] lg:ml-14" />
                                <p className="text-[#363636]">cs@hil.in</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="bg-white shadow-[0px_5px_15px_rgba(0,0,0,0.35)] lg:p-10 lg:flex lg:gap-20 xs:p-5 xs:mt-5 lg:mt-10 xs:items-center xs:px-4">
                    <img src="/img/noun-user.png" className="lg:w-[10%] xs:w-[30%] xs:m-auto" />
                    <div>
                        <p className="text-[22px] text-[#363636] mt-5">Ms. Kishor Khatri</p>
                        <p className="text-[15px] text-[#363636] mt-2">Company secretory & compliance officer and nodal officer 6th floor, Birla Tower, 25 Barakhamba Road,<br /> New Delhi-110001</p>
                        <div className="lg:flex lg:gap-6 lg:mt-5 xs:mt-4 items-center xs:gap-4">
                            <div className="flex gap-4 xs:mt-2">
                                <img src="/img/noun-phone.png" className="w-[20px] h-[18px]" />
                                <p className="text-[#363636]">+91-011-42092100, 8977754654</p>
                            </div>
                            <div className="flex gap-4 xs:mt-2">
                                <img src="/img/noun-email.png" className="w-[20px] h-[18px] lg:ml-14" />
                                <p className="text-[#363636]">cs@hil.in</p>
                            </div>
                        </div>
                    </div>
                </div> */}
            </div>
        </section>
    )
}

export default ContactShareHolder;