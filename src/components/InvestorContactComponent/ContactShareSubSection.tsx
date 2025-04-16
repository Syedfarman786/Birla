import { InvestorSection2 } from "@/services/types/investorContactPageType";

interface IPropsShareSub {
    shareSubData?: InvestorSection2
}

const ContactShareSubSection = ({ shareSubData }: IPropsShareSub) => {

    // console.log(shareSubData, "----------shareSub")

    const status = parseInt(shareSubData?.status || "");
    if (!status) return null;

    return (
        <section className="mt-20">
            <div className="container_ grid lg:grid-cols-[35%_61%] gap-[4%]">
                <div className="bg-[#ECE9E4] p-10 justify-center items-center lg:flex reach-investor" dangerouslySetInnerHTML={{ __html: shareSubData?.left.description || "" }}>
                    {/* <p className="text-[20px] text-[#363636] text-center">
                        To access the online <br/> Dispute Resolution platform, <br/> please <a className="text-[--red-color] underline">click here</a>
                    </p> */}
                </div>
                <div className="bg-[#ECE9E4] p-10">
                    <p className="text-[20px] text-[#363636]" style={{ fontFamily: "var(--AvenirLTStd-Heavy)" }} dangerouslySetInnerHTML={{ __html: shareSubData?.right.title || "" }}/>
                        {/* {shareSubData?.right.title}
                    </p> */}
                    <p className="text-[#363636] mt-4">
                        {shareSubData?.right.address}
                    </p>
                    <div className="flex lg:gap-6 xs:gap-3 xs:grid xs:grid-cols-1 mt-4 items-center">
                        <div className="flex gap-4 items-center">
                            <img src="/img/noun-phone.png" className="w-[20px] h-[18px]" />
                            <p className="text-[#363636]">{shareSubData?.right.phone}</p>
                        </div>
                        <div className="flex gap-4 items-center">
                            <img src="/img/noun-email.png" className="w-[20px] h-[18px] lg:ml-14" />
                            <p className="text-[#363636]">{shareSubData?.right.email}</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ContactShareSubSection;