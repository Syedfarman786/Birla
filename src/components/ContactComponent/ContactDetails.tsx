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
                <div className="flex justify-between ContactDetail">
                    <div>   
                        <h6 className="text-center choco-color">Phone</h6>
                        <p className="font-26px text-center choco-color">+91 {contactDetails?.phone}</p>
                    </div>
                    <div>
                        <h6 className="text-center choco-color">Toll Free No</h6>
                        <p className="font-26px text-center choco-color">{contactDetails?.tollFreeNo}</p>
                    </div>
                    <div>
                        <h6 className="text-center choco-color">Email</h6>
                        <p className="font-26px text-center choco-color">{contactDetails?.email}</p>
                    </div>
                    <div>
                        <h6 className="text-center choco-color">CIN No</h6>
                        <p className="font-26px text-center choco-color">{contactDetails?.cinNo}</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default ContactDetails;