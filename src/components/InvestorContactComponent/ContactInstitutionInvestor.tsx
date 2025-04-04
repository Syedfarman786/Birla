import { InvestorSection3 } from "@/services/types/investorContactPageType";

interface IPropsShareInvestor {
  shareInvestorData?: InvestorSection3;
}

const ContactInstitutionInvestor = ({
  shareInvestorData,
}: IPropsShareInvestor) => {
  // console.log(shareInvestorData, "--------shareInvestor")

  if (!shareInvestorData?.status) return null;

  return (
    <section className="mb-20 xs:my-[10%]">
      <div className="container_">
        <div className="lg:my-[4%]">
          <h2 className="text-center text-[28px]">
            {shareInvestorData?.heading}
          </h2>
        </div>
        {shareInvestorData?.investors.map((item, index) => {
          return (
            <div
              className="bg-white shadow-[0px_5px_15px_rgba(0,0,0,0.35)] lg:p-10 lg:flex lg:gap-20 xs:p-5 xs:mt-5 xs:items-center xs:px-4"
              key={index}
            >
              <img
                src={item.thumbnail}
                className="lg:w-[10%] lg:h-[5%] xs:w-[30%] xs:m-auto"
              />
              <div>
                {/* <div className="flex items-center lg:gap-10 xs:gap-4"> */}
                <p
                  className="text-[22px] text-[#363636] mt-5"
                  style={{ fontFamily: "var(--AvenirLTStd-Heavy)" }}
                >
                  {item.name}
                </p>

                {item.designation && (
                  <p className="lg:text-[16px] xs:text-[14px] text-[#363636] xs:mt-6">
                    {item.designation}
                  </p>
                )}
                {/* <p className="lg:text-[16px] xs:text-[14px] text-[#363636] lg:mt-5 xs:mt-6">
                    ({item.designation})
                  </p> */}
                {/* </div> */}
                <p className="text-[16px] text-[#363636] mt-2">
                  {item.address}
                </p>
                <div className="lg:flex lg:gap-6 xs:gap-3 mt-5 items-center">
                  <div className="flex gap-4 xs:mt-2">
                    <img
                      src="/img/noun-phone.png"
                      className="w-[20px] h-[18px]"
                    />
                    <p className="text-[#363636]">
                      {item.phone1}
                      {item.phone2 ? `, ${item.phone2}` : ""}
                    </p>
                  </div>
                  <div className="flex gap-4 xs:mt-2">
                    <img
                      src="/img/noun-email.png"
                      className="w-[20px] h-[18px] lg:ml-14"
                    />
                    <p className="text-[#363636]">{item.email1}</p>
                  </div>
                  <div className="flex gap-4 xs:mt-2">
                    <img
                      src="/img/noun-email.png"
                      className="w-[20px] h-[18px] lg:ml-14"
                    />
                    <p className="text-[#363636]">{item.email2}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        {/* <div className="bg-white shadow-[0px_5px_15px_rgba(0,0,0,0.35)] lg:p-10 lg:flex lg:gap-20 xs:p-5 xs:mt-5 xs:items-center xs:px-4">
                    <img src="/img/noun-user.png" className="lg:w-[10%] lg:h-[5%] xs:w-[30%] xs:m-auto" />
                    <div>
                        <div className="flex items-center lg:gap-10 xs:gap-4">
                            <p className="text-[22px] text-[#363636] mt-5">Ms. Ajay Kapadia</p>
                            <p className="lg:text-[16px] xs:text-[14px] text-[#363636] lg:mt-5 xs:mt-6">(Chief Financial Officer)</p>
                        </div>
                        <p className="text-[15px] text-[#363636] mt-2">Company secretory & compliance officer and nodal officer 6th floor, Birla Tower, 25 Barakhamba Road,<br /> New Delhi-110001</p>
                        <div className="lg:flex lg:gap-6 xs:gap-3 mt-5 items-center">
                            <div className="flex gap-4 xs:mt-2">
                                <img src="/img/noun-phone.png" className="w-[20px] h-[18px]" />
                                <p className="text-[#363636]">+91-011-42092100, 8977754654</p>
                            </div>
                            <div className="flex gap-4 xs:mt-2">
                                <img src="/img/noun-email.png" className="w-[20px] h-[18px] lg:ml-14" />
                                <p className="text-[#363636]">siddharth@cdr-india.com</p>
                            </div>
                            <div className="flex gap-4 xs:mt-2">
                                <img src="/img/noun-email.png" className="w-[20px] h-[18px] lg:ml-14" />
                                <p className="text-[#363636]">mit@cdr-india.com</p>
                            </div>
                        </div>
                    </div>
                </div> */}
      </div>
    </section>
  );
};

export default ContactInstitutionInvestor;
