import { InvestorSection1 } from "@/services/types/investorContactPageType";

interface IPropsShareHolder {
  shareHolderData?: InvestorSection1;
}

const ContactShareHolder = ({ shareHolderData }: IPropsShareHolder) => {
  // console.log(shareHolderData, "-----------shareHolderData");

  if (!shareHolderData?.status) return null;

  return (
    <section>
      <div className="container_">
        <div className="lg:my-[4%] flex mx-auto justify-center">
          <h2 className="text-center text-[28px] w-[50%] xs:w-[100%]">
            {shareHolderData?.heading}
          </h2>
        </div>
        {shareHolderData?.investors.map((item, index) => {
          return (
            <div
              className="bg-white mb-10 shadow-[0px_5px_15px_rgba(0,0,0,0.35)] lg:p-10 lg:flex lg:gap-20 xs:p-5 xs:mt-5 xs:items-center xs:px-4"
              key={index}
            >
              <img
                src={item.thumbnail}
                className="lg:w-[10%] xs:w-[30%] xs:m-auto"
              />
              <div>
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
                <p className="text-[16px] text-[#363636] mt-2">
                  {item.address}
                </p>
                <div className="lg:flex lg:gap-6 lg:mt-5 xs:mt-4 items-center xs:gap-4">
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
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ContactShareHolder;
