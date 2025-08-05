import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { PageService } from "@/services/api/endpoints/pageService";
import { useParams, usePathname } from "next/navigation";

interface ContactUsResponse {
  msg: string;
  error: boolean;
  status: number;
}

// const PopupForm = ({ options }: any) => {
//     const [isOpen, setIsOpen] = useState(false);
//     const [loading, setLoading] = useState(false);
//     const [message, setMessage] = useState('');
//     const { register, handleSubmit, formState: { errors }, reset } = useForm();

//     const openPopup = () => setIsOpen(true);
//     const closePopup = () => {
//         setIsOpen(false);
//         setMessage("");
//         reset();
//     };

//     const onSubmit = async (data: any) => {
//         setLoading(true);
//         try {
//             console.log('Form Data:', data);
//             const response = await PageService.postPageContent<ContactUsResponse>(
//                 "contact/enquiry",
//                 data
//             );
//             setMessage(response.msg);
//         } catch (error) {
//             console.error('Form Submission Error:', error);
//             setMessage('Something went wrong. Please try again later.');
//         } finally {
//             setLoading(false);
//             reset();
//         }
//     };

//     return (
//         <div>
//             {isOpen && (
//                 <div
//                     className="bg-[rgba(0,_0,_0,_0.7)] w-full h-full fixed top-0 flex justify-center items-center z-[9999999]"
//                     onClick={closePopup}
//                 >
//                     <div
//                         className="PopupSec bg-[#ece9e4] lg:w-[60%] w-[90%] mx-auto py-10 px-2 relative"
//                         onClick={(e) => e.stopPropagation()}
//                     >
//                         {/* Close Button */}
//                         <div
//                             className="closeIcon cursor-pointer bg-[#a59186] text-white flex justify-center items-center w-[30px] h-[30px] rounded-full border border-[#a59186] absolute top-[-9px] right-[-9px]"
//                             onClick={closePopup}
//                         >
//                             <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
//                                 <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" strokeWidth="2" />
//                                 <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" strokeWidth="2" />
//                             </svg>
//                         </div>

//                         {/* Popup Content */}
//                         <div className="container_">
//                             <h2 className="text-[36px] text-[#a59186] mb-2 text-center">Write to us</h2>
//                             <p className="lg:text-[21px] text-[17px] text-[#000] text-center mb-8">Please fill out the form and our representative will contact you within 24hrs</p>
//                             <form onSubmit={handleSubmit(onSubmit)}>
//                                 <div className="PopupInnerField grid lg:grid-cols-2 grid-cols-1 lg:gap-y-8 gap-y-5 gap-x-10">
//                                     <input type="text" placeholder="Name" {...register('name', { required: true })} className="bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] rounded-[4px]" />
//                                     {errors.name && <span>This field is required</span>}

//                                     <input type="number" placeholder="Phone" {...register('phone', { required: true })} className="bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] rounded-[4px]" />
//                                     {errors.phone && <span>This field is required</span>}

//                                     <input type="text" placeholder="Email" {...register('email', { required: true, pattern: /^\S+@\S+$/i })} className="bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] rounded-[4px]" />
//                                     {errors.email && <span>Invalid email address</span>}

//                                     {/* Dropdown */}
//                                     <select {...register('enquiryType', { required: true })} className="bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] rounded-[4px]">
//                                         <option value="" disabled>Enquiry type</option>
//                                         {options.map((option: any, index: number) => (
//                                             <option key={index} value={option}>{option}</option>
//                                         ))}
//                                     </select>
//                                     {errors.enquiryType && <span>This field is required</span>}
//                                 </div>

//                                 <textarea placeholder="Your query" {...register('message', { required: true })} className="bg-[#f9f9f9] text-[#999999] resize-none w-full h-[100px] text-[17px] lg:mt-9 mt-6 py-[7px] px-[18px] rounded-[8px]" />
//                                 {errors.query && <span>This field is required</span>}

//                                 {/* Buttons */}
//                                 <div className="PopupBtns mt-5 flex items-center gap-10">
//                                     <button type="submit" className="bg-[#f3888c] text-[16px] px-5 py-1 text-white font-bold border border-[#f3888c] transition-all duration-500 hover:bg-white hover:text-[#f3888c]" disabled={loading}>{loading ? 'Submitting...' : 'Submit'}</button>
//                                     <button type="button" className="px-5 py-1 text-[#000] border border-[#f3888c] transition-all duration-500 hover:bg-white hover:text-[#f3888c]" onClick={closePopup}>Cancel</button>
//                                 </div>
//                             </form>
//                             {message && <p>{message}</p>}
//                         </div>
//                     </div>
//                 </div>
//             )}

//             <div className="border border-[--red-color] mx-auto justify-center text-[--red-color] flex py-4 px-20 w-[20%] hover:bg-[--red-color] hover:text-white transition-all duration-300">
//                 <Link href="#" className="text-inherit" onClick={openPopup}>Know More</Link>
//             </div>
//         </div>
//     );
// };

const PopupForm = ({ options, isDetail }: any) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();
  const pathname = usePathname();

  const openPopup = () => setIsOpen(true);
  const closePopup = () => {
    setIsOpen(false);
    setMessage("");
    reset();
  };

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      console.log("Form Data:", data);
      const response = await PageService.postPageContent<ContactUsResponse>(
        "contact/enquiry",
        data
      );
      setMessage(response.msg);
    } catch (error) {
      console.error("Form Submission Error:", error);
      setMessage("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
      reset();
    }
  };

  return (
    <div>
      {isOpen && (
        <div
          className="bg-[rgba(0,_0,_0,_0.7)] w-full h-full fixed top-0 flex justify-center items-center z-[9999999] left-0"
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
                <line
                  x1="18"
                  y1="6"
                  x2="6"
                  y2="18"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <line
                  x1="6"
                  y1="6"
                  x2="18"
                  y2="18"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
            </div>

            {/* Popup Content */}
            <div className="container_">
              <h2 className="text-[36px] text-[#a59186] mb-2 text-center">
                Write to us
              </h2>
              <p className="lg:text-[21px] text-[17px] text-[#000] text-center mb-8">
                Please fill out the form and our representative will contact you
                within 24hrs
              </p>
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="PopupInnerField grid lg:grid-cols-2 grid-cols-1 lg:gap-y-8 gap-y-5 gap-x-10">
                  <div>
                    <div className="grid grid-cols-1">
                      <input
                        type="text"
                        placeholder="Name*"
                        required
                        {...register("name", { required: "Name is required" })}
                        className="bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] rounded-[4px]"
                      />
                    </div>
                    {errors.name && (
                      <span className="text-red-500">
                        {errors.name.message as string}
                      </span>
                    )}
                  </div>

                  <div>
                    <div className="grid grid-cols-1">
                      <input
                        type="text"
                        placeholder="Phone*"
                        required
                        {...register("phone", {
                          required: "Phone number is required",
                          pattern: {
                            value: /^[0-9]{10}$/,
                            message: "Invalid phone number",
                          },
                        })}
                        className="bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] rounded-[4px]"
                      />
                    </div>
                    {errors.phone && (
                      <span className="text-red-500">
                        {errors.phone.message as string}
                      </span>
                    )}
                  </div>

                  <div>
                    <div className="grid grid-cols-1">
                      <input
                        type="text"
                        placeholder="Email"
                        {...register("email", {
                          pattern: {
                            value: /^\S+@\S+$/i,
                            message: "Invalid email address",
                          },
                        })}
                        className="bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] rounded-[4px]"
                      />
                    </div>
                    {errors.email && (
                      <span className="text-red-500">
                        {errors.email.message as string}
                      </span>
                    )}
                  </div>

                  <div className="w-full">
                    <div className="relative">
                      <select
                        {...register("enquiryType", {
                          required: "Enquiry type is required",
                        })}
                        required
                        className="w-full bg-[#f9f9f9] text-[#999999] text-[17px] py-[6px] px-[12px] rounded-[4px]"
                        defaultValue={""}
                      >
                        <option value="" disabled>
                          Choose your query type*
                        </option>
                        {options.map((option: any, index: number) => (
                          <option key={index} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none bg-[#a59186] rounded-r-md">
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <polygon points="12,16 6,10 18,10" fill="#f9f9f9" />
                        </svg>
                      </div>
                    </div>
                    {errors.enquiryType && (
                      <span className="text-red-500">
                        {errors.enquiryType.message as string}
                      </span>
                    )}
                  </div>
                </div>

                {/* <textarea placeholder="Your query" {...register('message', { required: 'Message is required' })} className="bg-[#f9f9f9] text-[#999999] resize-none w-full h-[100px] text-[17px] lg:mt-9 mt-6 py-[7px] px-[18px] rounded-[8px]" />
                                {errors.message && <span className="text-red-500">{errors.message.message as string}</span>} */}

                {/* Buttons */}
                <p
                  className="text-[#999999] text-[14px] mt-3"
                  style={{
                    fontFamily: "var(--AvenirLTStd-Medium)",
                    letterSpacing: "0.5px",
                  }}
                >
                  *Mandatory fields
                </p>
                <div className="PopupBtns flex items-center gap-10">
                  <input
                    type="hidden"
                    value={"Popup"}
                    {...register("enquiry")}
                  />
                  <input type="hidden" value={pathname} {...register("source")} />
                  <button
                    type="submit"
                    className="bg-[#f3888c] text-[16px] mt-4 px-5 py-1 text-white font-bold border border-[#f3888c] transition-all duration-500 hover:bg-white hover:text-[#f3888c]"
                    disabled={loading}
                  >
                    {loading ? "Submitting..." : "Submit"}
                  </button>
                  <button
                    type="button"
                    className="px-5 py-1 mt-4 text-[#000] border border-[#f3888c] transition-all duration-500 hover:bg-white hover:text-[#f3888c]"
                    onClick={closePopup}
                  >
                    Cancel
                  </button>
                </div>
              </form>
              {message && <p className="text-green-500">{message}</p>}
            </div>
          </div>
        </div>
      )}

      <div
        className={`cursor-pointer border border-[--red-color] text-lg xs:text-sm mx-auto justify-center flex w-fit ${
          isDetail
            ? "bg-[--red-color] hover:bg-white text-white hover:text-[--red-color] py-3 xl:px-4 px-4"
            : "hover:bg-[--red-color] text-[--red-color] hover:text-white py-4 xl:px-6 px-6"
        } transition-all duration-300`}
        onClick={openPopup}
      >
        {!isDetail ? (
          <Link href="#" className="text-inherit">
            Know More
          </Link>
        ) : (
          "Enquire Now"
        )}
      </div>
    </div>
  );
};

export default PopupForm;
