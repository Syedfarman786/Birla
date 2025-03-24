import { ContactInfo } from "@/services/types/contactPageType";

interface IPropsContactDetails {
    contactDetails ?: ContactInfo
}

const ContactDetails = ({contactDetails} : IPropsContactDetails) => {

    // console.log(contactDetails, "-------contactDetails");

    if (!contactDetails?.status) return null; 

    return (
        <section className="ContactSocialSec">
            <div className="container_">
                <div className="grid grid-cols-3 justify-between ContactDetail">
                    <div>   
                        <h5 className="text-center choco-color" style={{fontFamily: "var(--AvenirLTStd-Heavy)"}}>Phone</h5>
                        <p className="text-[24px] text-center choco-color">+91 {contactDetails?.phone}</p>
                    </div>
                    <div>
                        <h5 className="text-center choco-color" style={{fontFamily: "var(--AvenirLTStd-Heavy)"}}>Toll Free No</h5>
                        <p className="text-[24px] text-center choco-color">{contactDetails?.tollFreeNo}</p>
                    </div>
                    <div>
                        <h5 className="text-center choco-color" style={{fontFamily: "var(--AvenirLTStd-Heavy)"}}>Email</h5>
                        <p className="text-[24px] text-center choco-color">{contactDetails?.email}</p>
                    </div>
                    {/* <div>
                        <h5 className="text-center choco-color" style={{fontFamily: "var(--AvenirLTStd-Heavy)"}}>CIN No</h5>
                        <p className="text-[24px] text-center choco-color">{contactDetails?.cinNo}</p>
                    </div> */}
                </div>
            </div>
        </section>
    );
}

export default ContactDetails;