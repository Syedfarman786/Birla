// "use client";
// import React from "react";
// import { useState } from "react";

// const PopUp = () => {
//     const [selected, setSelected] = useState("");
//     const options = ["General", "Support", "Sales", "Feedback"];

//     const [isOpen, setIsOpen] = useState(false);
//     const openPopup = () => setIsOpen(true);
//     const closePopup = () => setIsOpen(false);

//     return(
//         <>
//             {isOpen && (
//                 <div 
//                     className="bg-[rgba(0,_0,_0,_0.7)] w-full h-[100%] fixed top-[0] flex justify-center items-center z-[9999999]"
//                     onClick={closePopup} 
//                 >
//                     <div className="PopupSec bg-[#ece9e4] lg:w-[60%] w-[90%] mx-auto py-10 px-2 relative" onClick={(e) => e.stopPropagation()}>
//                         <div 
//                             className="closeIcon cursor-pointer bg-[#a59186] text-white flex justify-center items-center w-[30px] h-[30px] rounded-[100%] border border-[#a59186] absolute top-[-9px] right-[-9px]"
//                             onClick={closePopup}
//                         >
//                             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                                 <line x1="18" y1="6" x2="6" y2="18" />
//                                 <line x1="6" y1="6" x2="18" y2="18" />
//                             </svg>
//                         </div>
//                         <div className="container_">
//                             <h2 className="text-[36px] text-[#a59186] mb-2 text-center">Write to us</h2>
//                             <p className="lg:text-[21px] text-[17px] text-[#000] text-center mb-8">Please fill out the form and <br /> our representative will contact you within 24hrs</p>
//                             <form>
//                                 <div className="PopupInnerField grid lg:grid-cols-2 grid-cols-1 lg:gap-y-8 gap-y-5 gap-x-10">
//                                     <input type="text" placeholder="Name" className="bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] rounded-[4px]" />
//                                     <input type="text" placeholder="Phone" className="bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] rounded-[4px]" />
//                                     <input type="text" placeholder="Email" className="bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] rounded-[4px]" />
//                                     <div className="relative w-full">
//                                     <select
//                                       className="w-full bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] focus:outline-none  rounded-[4px] appearance-none"
//                                       value={selected}
//                                       onChange={(e) => setSelected(e.target.value)}
//                                     >
//                                       <option value="" disabled>Enquiry type</option>
//                                       {options.map((option) => (
//                                         <option key={option} value={option}>
//                                           {option}
//                                         </option>
//                                       ))}
//                                     </select>
//                                     <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none bg-[#a59186] rounded-r-md">
//                                     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//                                             <rect width="24" height="24" fill="#A08F86" />
//                                             <polygon points="12,16 6,10 18,10" fill="#f9f9f9" />
//                                         </svg>
//                                     </div>
//                                     </div>
//                                 </div>
//                                 <textarea placeholder="Your query" className="bg-[#f9f9f9] text-[#999999] resize-none w-full h-[100px] text-[17px] lg:mt-9 mt-6 py-[7px] px-[18px] rounded-[8px]"></textarea>
//                                 <div className="PopupBtns mt-5 flex items-center gap-10">
//                                 <button className="bg-[#f3888c] text-[16px] px-5 py-1 text-white font-bold mt-4 border border-[#f3888c] transition-all duration-500 ease-linear hover:bg-white hover:border-[#f3888c] hover:text-red-500" style={{letterSpacing:'1px'}}>Submit</button>
//                                 <button type="button" className="px-5 py-1 text-[#000] font-bold text-[16px] mt-4 border border-[#f3888c] transition-all duration-500 ease-linear hover:bg-white hover:border-[#f3888c] hover:text-red-500" onClick={closePopup}>Cancel</button>
//                                 </div>
//                             </form>
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </>
//     )
// }

// export default PopUp;

// components/Popup.tsx
"use client";

import { PageService } from "@/services/api/endpoints/pageService";
import Link from "next/link";
import React, { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";

interface PopupProps {
    settingsData: any;
}

interface FormData {
    name: string;
    phone: string;
    email: string;
    enquiryType: string;
    message: string;
}

interface ContactUsResponse {
    msg: string,
    error: boolean,
    status: number
}

// const PopUp: React.FC<PopupProps> = ({ settingsData }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [selected, setSelected] = useState("");
//   const options = ["General", "Support", "Sales", "Feedback"];

//   const openPopup = (event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
//     event.preventDefault();
//     setIsOpen(true);
//   };

//   const closePopup = () => setIsOpen(false);

//   return (
//     <>
//       {/* Link to Open Popup */}
//       <Link
//         href={settingsData?.data?.reachUsButtonLink || "#"}
//         className="fixes-label"
//         onClick={openPopup}
//       >
//         {settingsData?.data?.reachUsButtonName}
//       </Link>

//       {/* Popup */}
//       {isOpen && (
//         <div
//           className="bg-[rgba(0,_0,_0,_0.7)] w-full h-full fixed top-0 flex justify-center items-center z-[9999999]"
//           onClick={closePopup}
//         >
//           <div
//             className="PopupSec bg-[#ece9e4] lg:w-[60%] w-[90%] mx-auto py-10 px-2 relative"
//             onClick={(e) => e.stopPropagation()}
//           >
//             {/* Close Button */}
//             <div
//               className="closeIcon cursor-pointer bg-[#a59186] text-white flex justify-center items-center w-[30px] h-[30px] rounded-full border border-[#a59186] absolute top-[-9px] right-[-9px]"
//               onClick={closePopup}
//             >
//               <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
//                 <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" strokeWidth="2" />
//                 <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" strokeWidth="2" />
//               </svg>
//             </div>

//             {/* Popup Content */}
//             <div className="container_">
//               <h2 className="text-[36px] text-[#a59186] mb-2 text-center">Write to us</h2>
//               <p className="lg:text-[21px] text-[17px] text-[#000] text-center mb-8">
//                 Please fill out the form and our representative will contact you within 24hrs
//               </p>
//               <form>
//                 {/* Form Fields */}
//                 <div className="PopupInnerField grid lg:grid-cols-2 grid-cols-1 lg:gap-y-8 gap-y-5 gap-x-10">
//                   <input
//                     type="text"
//                     placeholder="Name"
//                     className="bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] rounded-[4px]"
//                   />
//                   <input
//                     type="text"
//                     placeholder="Phone"
//                     className="bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] rounded-[4px]"
//                   />
//                   <input
//                     type="text"
//                     placeholder="Email"
//                     className="bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] rounded-[4px]"
//                   />
//                   {/* Select Dropdown */}
//                   <div className="relative w-full">
//                     <select
//                       className="w-full bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] focus:outline-none rounded-[4px] appearance-none"
//                       value={selected}
//                       onChange={(e) => setSelected(e.target.value)}
//                     >
//                       <option value="" disabled>
//                         Enquiry type
//                       </option>
//                       {options.map((option) => (
//                         <option key={option} value={option}>
//                           {option}
//                         </option>
//                       ))}
//                     </select>
//                     <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none bg-[#a59186] rounded-r-md">
//                       <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
//                         <polygon points="12,16 6,10 18,10" fill="#f9f9f9" />
//                       </svg>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Textarea */}
//                 <textarea
//                   placeholder="Your query"
//                   className="bg-[#f9f9f9] text-[#999999] resize-none w-full h-[100px] text-[17px] lg:mt-9 mt-6 py-[7px] px-[18px] rounded-[8px]"
//                 ></textarea>

//                 {/* Buttons */}
//                 <div className="PopupBtns mt-5 flex items-center gap-10">
//                   <button
//                     className="bg-[#f3888c] text-[16px] px-5 py-1 text-white font-bold mt-4 border border-[#f3888c] transition-all duration-500 ease-linear hover:bg-white hover:border-[#f3888c] hover:text-red-500"
//                     style={{ letterSpacing: "1px" }}
//                   >
//                     Submit
//                   </button>
//                   <button
//                     type="button"
//                     className="px-5 py-1 text-[#000] font-bold text-[16px] mt-4 border border-[#f3888c] transition-all duration-500 ease-linear hover:bg-white hover:border-[#f3888c] hover:text-red-500"
//                     onClick={closePopup}
//                   >
//                     Cancel
//                   </button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

const PopUp: React.FC<PopupProps> = ({ settingsData }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selected, setSelected] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const options = ["General", "Support", "Sales", "Feedback"];

    const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();

    const openPopup = (event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
        event.preventDefault();
        setIsOpen(true);
    };

    const closePopup = () => {
        setIsOpen(false);
        setMessage("")
        reset();
    };

    const onSubmit: SubmitHandler<FormData> = async (data: any) => {
        setLoading(true);
        try {
            console.log('Form Data:', data);
            const response = await PageService.postPageContent<ContactUsResponse>(
                "contact/enquiry",
                data
            );
            setMessage(response.msg);
        } catch (error) {
            console.error('Form Submission Error:', error);
            setMessage('Something went wrong. Please try again later.');
        } finally {
            setLoading(false);
            reset();
        }
    };

    return (
        <>
            {/* Link to Open Popup */}
            <Link
                href={settingsData?.data?.reachUsButtonLink || "#"}
                className="fixes-label"
                onClick={openPopup}
            >
                {settingsData?.data?.reachUsButtonName}
            </Link>

            {/* Popup */}
            {isOpen && (
                <div
                    className="bg-[rgba(0,_0,_0,_0.7)] w-full h-full fixed top-0 flex justify-center items-center z-[9999999]"
                    onClick={closePopup}
                >
                    <div
                        className="PopupSec bg-[#ece9e4] lg:w-[60%] w-[90%] mx-auto py-10 px-2 relative"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <div
                            className="closeIcon cursor-pointer bg-[#a59186] text-white flex justify-center items-center w-[30px] h-[30px] rounded-full border border-[#a59186] absolute top-[-9px] right-[-9px]"
                            onClick={closePopup}
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" strokeWidth="2" />
                                <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" strokeWidth="2" />
                            </svg>
                        </div>

                        {/* Popup Content */}
                        <div className="container_">
                            <h2 className="lg:text-[36px] text-[33px] text-[#a59186] mb-2 text-center">Write to us</h2>
                            <p className="lg:text-[21px] text-[17px] text-[#000] text-center mb-8">
                                Please fill out the form and our representative will contact you within 24hrs
                            </p>
                            <form onSubmit={handleSubmit(onSubmit)}>
                                {/* Form Fields */}
                                <div className="PopupInnerField grid lg:grid-cols-2 grid-cols-1 lg:gap-y-8 gap-y-[10px] gap-x-10">
                                    <div>
                                        <div className="grid grid-cols-1">
                                            <input
                                                type="text"
                                                placeholder="Name"
                                                className="bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] rounded-[4px]"
                                                {...register("name", { required: "Name is required" })}
                                            />
                                        </div>
                                        {errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}
                                    </div>
                                    <div>
                                        <div className="grid grid-cols-1">
                                            <input
                                                type="text"
                                                placeholder="Phone"
                                                className="bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] rounded-[4px]"
                                                {...register("phone", { required: "Phone is required", pattern: { value: /^\d{10}$/, message: "Invalid phone number" } })}
                                            />
                                        </div>
                                        {errors.phone && <span className="text-red-500 text-sm">{errors.phone.message}</span>}
                                    </div>
                                    <div>
                                        <div className="grid grid-cols-1">
                                            <input
                                                type="text"
                                                placeholder="Email"
                                                className="bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] rounded-[4px]"
                                                {...register("email", { required: "Email is required", pattern: { value: /^\S+@\S+$/i, message: "Invalid email address" } })}
                                            />
                                        </div>
                                        {errors.email && <span className="text-red-500 text-sm">{errors.email.message}</span>}
                                    </div>

                                    {/* Select Dropdown */}
                                    <div className="w-full">
                                        <div className="relative">
                                            <select
                                                className="w-full bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] focus:outline-none rounded-[4px] appearance-none"
                                                {...register("enquiryType", { required: "Enquiry type is required" })}
                                            >
                                                <option value="" disabled>
                                                    Enquiry type
                                                </option>
                                                {options.map((option) => (
                                                    <option key={option} value={option}>
                                                        {option}
                                                    </option>
                                                ))}
                                            </select>
                                            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none bg-[#a59186] rounded-r-md">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                    <polygon points="12,16 6,10 18,10" fill="#f9f9f9" />
                                                </svg>
                                            </div>
                                        </div>
                                        {errors.enquiryType && <span className="text-red-500 text-sm">{errors.enquiryType.message}</span>}
                                    </div>
                                </div>

                                {/* Textarea */}
                                <div>
                                    <div className="grid grid-cols-1">
                                        <textarea
                                            placeholder="Your query"
                                            className="bg-[#f9f9f9] text-[#999999] resize-none w-full h-[100px] text-[17px] lg:mt-9 mt-[13px] py-[7px] px-[18px] rounded-[8px]"
                                            {...register("message", { required: "Query is required" })}
                                        >
                                            
                                        </textarea>
                                    </div>
                                    {errors.message && <span className="text-red-500 text-sm">{errors.message.message}</span>}
                                </div>

                                {/* Buttons */}
                                <div className="PopupBtns lg:mt-5 mt-3 flex items-center gap-10">
                                    <button
                                        type="submit"
                                        className="bg-[#f3888c] text-[16px] px-5 py-1 text-white font-bold mt-4 border border-[#f3888c] transition-all duration-500 ease-linear hover:bg-white hover:border-[#f3888c] hover:text-red-500"
                                        style={{ letterSpacing: "1px" }}
                                        disabled={loading}
                                    >
                                        {loading ? 'Submitting...' : 'Submit'}
                                    </button>
                                    <button
                                        type="button"
                                        className="px-5 py-1 text-[#000] font-bold text-[16px] mt-4 border border-[#f3888c] transition-all duration-500 ease-linear hover:bg-white hover:border-[#f3888c] hover:text-red-500"
                                        onClick={closePopup}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                            {message && <p className="text-green-500 mt-4">{message}</p>}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default PopUp;
