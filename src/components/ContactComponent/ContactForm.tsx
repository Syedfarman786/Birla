// const ContactForm = () => {

//     return (
//         <section className="container_ ContactFormSec">
//             <div className="flex ContactWriteSec">
//                 <div className="w-[40%] ContactFormWidth40">
//                     <img src="/img/education1.png" className="h-auto" />
//                 </div>
//                 <div className="w-[70%] px-10 py-5 bg-[#e5e7eb] WriteUsForm ContactFormWidth70">
//                     <h5>Write to us</h5>
//                     <p className="mt-4 font-21px">Please fill out the form & our representative will contact you within 24hrs.</p>
//                     <div>
//                         <div className="flex gap-5 w-full justify-between mt-5 ContactFirstRow">
//                             <div className="flex gap-4 border-[#717171] py-1 w-full ContactInput">
//                                 <label>
//                                     <svg xmlns="http://www.w3.org/2000/svg" width="22.041" height="27" viewBox="0 0 22.041 27">
//                                         <g id="noun-user-7112874" transform="translate(-24.648 -9.071)">
//                                             <path id="Path_36" data-name="Path 36" d="M43.768,50.711a11.095,11.095,0,0,0-16.2,0,10.348,10.348,0,0,0-2.843,8.438.648.648,0,0,0,.727.532A.619.619,0,0,0,26.024,59a9.185,9.185,0,0,1,2.525-7.482,9.727,9.727,0,0,1,14.241,0A9.179,9.179,0,0,1,45.315,59a.622.622,0,0,0,.569.679.431.431,0,0,0,.078,0,.638.638,0,0,0,.647-.537,10.341,10.341,0,0,0-2.841-8.438Z" transform="translate(0 -23.614)" fill="#313131"/>
//                                             <path id="Path_37" data-name="Path 37" d="M45.214,33.819a5.874,5.874,0,1,0-5.874-5.874A5.88,5.88,0,0,0,45.214,33.819Zm0-10.09a4.221,4.221,0,1,1-4.221,4.221A4.225,4.225,0,0,1,45.214,23.728Z" transform="translate(-9.545 -13)" fill="#313131"/>
//                                         </g>
//                                     </svg>
//                                 </label>
//                                 <input type="text" placeholder="Name" className="bg-transparent" />
//                             </div>
//                             <div className="flex gap-4 border-[#717171] py-1 w-full ContactInput">
//                                 <label>
//                                 <svg xmlns="http://www.w3.org/2000/svg" width="22" height="20.977" viewBox="0 0 22 20.977">
//                                     <g id="noun-phone-850921" transform="translate(-7 -9)">
//                                         <path id="Path_38" data-name="Path 38" d="M8.463,961.362a1.493,1.493,0,0,0-1.039.456A1.793,1.793,0,0,0,7,962.873c.209,6.117,2.142,11.01,5.636,14.357s8.528,5.119,14.813,5.108a1.936,1.936,0,0,0,1.047-.472,1.465,1.465,0,0,0,.472-1.031q.016-2.186.032-4.373a1.435,1.435,0,0,0-.48-1,1.5,1.5,0,0,0-1.039-.44,21.707,21.707,0,0,1-4.677-.839.521.521,0,0,0-.48.128l-2.59,2.51a16.149,16.149,0,0,1-6.451-6.267l2.574-2.494a.523.523,0,0,0,.136-.5,16.905,16.905,0,0,1-.959-4.892,1.441,1.441,0,0,0-.616-.943,1.677,1.677,0,0,0-1.047-.36H8.463Zm0,1.023H13.4a.706.706,0,0,1,.408.16.979.979,0,0,1,.224.24,15.667,15.667,0,0,0,.9,4.749l-2.654,2.582a.528.528,0,0,0-.08.64,17.75,17.75,0,0,0,7.363,7.155.527.527,0,0,0,.616-.072l2.67-2.6a20,20,0,0,0,4.653.807.543.543,0,0,1,.328.152.518.518,0,0,1,.16.288l-.032,4.341a.52.52,0,0,1-.16.312.64.64,0,0,1-.368.176c-6.077,0-10.8-1.7-14.07-4.828s-5.126-7.745-5.324-13.678a.533.533,0,0,1,.128-.264.744.744,0,0,1,.312-.16Z" transform="translate(0 -952.362)" fill="#313030"/>
//                                     </g>
//                                 </svg>
//                                 </label>
//                                 <input type="tel" placeholder="Phone" className="bg-transparent" />
//                             </div>
//                         </div>
//                         <div className="flex gap-5 w-full mt-5 ContactSecondRow">
//                             <div className="flex gap-4 border-[#717171] py-1 w-full ContactInput">
//                                 <label>
//                                 <svg xmlns="http://www.w3.org/2000/svg" width="25" height="26.984" viewBox="0 0 25 26.984">
//                                     <g id="noun-email-5855540" transform="translate(-16.258 -13.028)">
//                                         <path id="Path_39" data-name="Path 39" d="M151.692,261.151a2.465,2.465,0,0,1,.566,1.576v11.809a2.476,2.476,0,0,1-2.476,2.476H129.734a2.476,2.476,0,0,1-2.476-2.476V262.727a2.466,2.466,0,0,1,.534-1.536.363.363,0,0,1,.095-.167l2.781-2.78v-2.679a1.407,1.407,0,0,1,1.407-1.407h2.679l3.526-3.527a2.061,2.061,0,0,1,2.914,0l3.527,3.527h2.722a1.407,1.407,0,0,1,1.407,1.407v2.722l2.78,2.781a.365.365,0,0,1,.032.036A.394.394,0,0,1,151.692,261.151Zm-23.479.712a1.741,1.741,0,0,0-.228.864v11.809a1.749,1.749,0,0,0,1.749,1.749h20.048a1.749,1.749,0,0,0,1.749-1.749V262.727a1.739,1.739,0,0,0-.239-.883l-9.356,7.174,4.914,3.086a.364.364,0,1,1-.387.616l-5.143-3.23-1.362,1.044a.363.363,0,0,1-.443,0l-1.342-1.029-5.12,3.215a.364.364,0,0,1-.387-.616l4.891-3.071Zm2.454-2.591-2.013,2.013,2.013,1.544Zm5.114-5.114h7.91l-3.012-3.012a1.334,1.334,0,0,0-1.885,0Zm13.067,5.157V262.8l1.973-1.513Zm-9.112,10.472,8.385-6.446v-7.776a.68.68,0,0,0-.68-.68H132.075a.68.68,0,0,0-.68.68v7.8Z" transform="translate(-111 -237)" fill="#212121" fillRule="evenodd"/>
//                                     </g>
//                                 </svg>
//                                 </label>
//                                 <input type="email" placeholder="Email" className="bg-transparent" />
//                             </div>
//                             <div className="flex gap-4 border-[#717171] py-1 w-full ContactInput">
//                                 <label>
//                                 <svg xmlns="http://www.w3.org/2000/svg" width="25.506" height="25.506" viewBox="0 0 25.506 25.506">
//                                     <g id="Group_1" data-name="Group 1" transform="translate(-643 -5504)">
//                                         <g id="noun-comment-7411007" transform="translate(643 5504)">
//                                         <path id="Path_736" data-name="Path 736" d="M22.752,10.638A12.115,12.115,0,0,1,30.9,31.719a.32.32,0,0,0-.1.247.315.315,0,0,0,.121.239l3.355,2.664H22.752a12.115,12.115,0,1,1,0-24.231ZM35.505,22.753A12.753,12.753,0,1,0,22.752,35.506H35.186a.318.318,0,0,0,.2-.568l-3.782-3a12.716,12.716,0,0,0,3.9-9.182Z" transform="translate(-9.999 -10)" fillRule="evenodd"/>
//                                         </g>
//                                         <text id="_" data-name="?" transform="translate(656 5523)" fill="#343434" fontSize="17" fontFamily="SegoeUI, Segoe UI" letterSpacing="0.33em"><tspan x="-3.81" y="0">?</tspan></text>
//                                     </g>
//                                 </svg>
//                                 </label>
//                                 <select className="w-full bg-transparent">
//                                     <option>1</option>
//                                     <option>2</option>
//                                     <option>3</option>
//                                 </select>
//                             </div>
//                         </div>
//                         <div className="flex gap-4 border-[#717171] py-1 w-full ContactInput mt-5 ContactThirdRow">
//                             <label>
//                             <svg xmlns="http://www.w3.org/2000/svg" width="24.758" height="21.992" viewBox="0 0 24.758 21.992">
//                                 <g id="noun-chat-1233718" transform="translate(-3.5 -8.6)">
//                                     <path id="Path_41" data-name="Path 41" d="M26.1,8.6H5.627A2.134,2.134,0,0,0,3.5,10.727V22.96a2.134,2.134,0,0,0,2.127,2.127h7.047l6.834,5.452a.378.378,0,0,0,.16.053.16.16,0,0,0,.106-.027.306.306,0,0,0,.16-.239V25.087h6.2a2.134,2.134,0,0,0,2.127-2.127V10.727A2.174,2.174,0,0,0,26.1,8.6Zm1.6,14.36a1.6,1.6,0,0,1-1.6,1.6H19.642a.251.251,0,0,0-.266.266v4.973l-6.462-5.186a.378.378,0,0,0-.16-.053H5.627a1.6,1.6,0,0,1-1.6-1.6V10.727a1.6,1.6,0,0,1,1.6-1.6H26.1a1.6,1.6,0,0,1,1.6,1.6Z"/>
//                                     <path id="Path_42" data-name="Path 42" d="M25.229,30.038H40.317c.318,0,.529-.108.529-.269s-.212-.269-.529-.269H25.229c-.318,0-.529.108-.529.269S24.965,30.038,25.229,30.038Z" transform="translate(-17.702 -15.762)"/>
//                                     <path id="Path_43" data-name="Path 43" d="M25.229,30.038H40.317c.318,0,.529-.108.529-.269s-.212-.269-.529-.269H25.229c-.318,0-.529.108-.529.269S24.965,30.038,25.229,30.038Z" transform="translate(-17.702 -10.38)"/>
//                                 </g>
//                             </svg>
//                             </label>
//                             <input type="text" placeholder="Your Query" className="bg-transparent" />
//                         </div>
//                         <button className="bg-[var(--red-color)] w-full mt-10 py-2 font-extrabold font-20px text-white">SUBMIT</button>
//                     </div>
//                 </div>
//             </div>
//         </section>
//     )
// }

// export default ContactForm;

"use client";
import { PageService } from '@/services/api/endpoints/pageService';
import { ContactFormInfo } from '@/services/types/contactPageType';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

interface ContactUsResponse {
    msg: string,
    error: boolean,
    status: number
}

interface IPropsContactForm {
    contactForm?: ContactFormInfo
}

const ContactForm = ({ contactForm }: IPropsContactForm) => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<string | null>(null);

    // console.log(contactForm, "---------contactForm");

    if (!contactForm?.status) return null;

    const onSubmit = async (data: object) => {
        setLoading(true);
        setMessage(null);

        try {
            const response = await PageService.postPageContent<ContactUsResponse>(
                "contact/enquiry",
                data
            );
            // console.log(response, "-----------response");

            if (response.msg) {
                setMessage(response.msg);
                reset();
            }
        } catch (error) {
            console.error(error);
            setMessage("Submission failed! ❌");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="container_ ContactFormSec">
            <div className="flex ContactWriteSec">
                <div className="w-[40%] ContactFormWidth40">
                    <img src={contactForm?.contactFormImage} />
                </div>
                <div className="w-[70%] px-10 py-5 bg-[#e5e7eb] WriteUsForm ContactFormWidth70">
                    <h5>{contactForm?.heading}</h5>
                    <p className="mt-4 font-21px">{contactForm?.description}</p>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div>
                            <div className="flex gap-5 w-full justify-between mt-5 ContactFirstRow">
                                <div className="flex items-center justify-center gap-4 border-[#717171] py-1 w-full ContactInput">
                                    <label>
                                        {/* <svg xmlns="http://www.w3.org/2000/svg" width="22.041" height="27" viewBox="0 0 22.041 27">
                                            <g id="noun-user-7112874" transform="translate(-24.648 -9.071)">
                                                <path id="Path_36" data-name="Path 36" d="M43.768,50.711a11.095,11.095,0,0,0-16.2,0,10.348,10.348,0,0,0-2.843,8.438.648.648,0,0,0,.727.532A.619.619,0,0,0,26.024,59a9.185,9.185,0,0,1,2.525-7.482,9.727,9.727,0,0,1,14.241,0A9.179,9.179,0,0,1,45.315,59a.622.622,0,0,0,.569.679.431.431,0,0,0,.078,0,.638.638,0,0,0,.647-.537,10.341,10.341,0,0,0-2.841-8.438Z" transform="translate(0 -23.614)" fill="#313131" />
                                                <path id="Path_37" data-name="Path 37" d="M45.214,33.819a5.874,5.874,0,1,0-5.874-5.874A5.88,5.88,0,0,0,45.214,33.819Zm0-10.09a4.221,4.221,0,1,1-4.221,4.221A4.225,4.225,0,0,1,45.214,23.728Z" transform="translate(-9.545 -13)" fill="#313131" />
                                            </g>
                                        </svg> */}
                                        <img src='./img/name.png' />
                                    </label>
                                    <input type="text" placeholder="Name" required className="bg-transparent w-full" {...register("name", { required: true })} />
                                </div>
                                {errors.name && <span className="text-red-500">This field is required</span>}
                                <div className="flex items-center justify-center gap-4 border-[#717171] py-1 w-full ContactInput">
                                    <label>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 22 20.977">
                                            <g id="noun-phone-850921" transform="translate(-7 -9)">
                                                <path id="Path_38" data-name="Path 38" d="M8.463,961.362a1.493,1.493,0,0,0-1.039.456A1.793,1.793,0,0,0,7,962.873c.209,6.117,2.142,11.01,5.636,14.357s8.528,5.119,14.813,5.108a1.936,1.936,0,0,0,1.047-.472,1.465,1.465,0,0,0,.472-1.031q.016-2.186.032-4.373a1.435,1.435,0,0,0-.48-1,1.5,1.5,0,0,0-1.039-.44,21.707,21.707,0,0,1-4.677-.839.521.521,0,0,0-.48.128l-2.59,2.51a16.149,16.149,0,0,1-6.451-6.267l2.574-2.494a.523.523,0,0,0,.136-.5,16.905,16.905,0,0,1-.959-4.892,1.441,1.441,0,0,0-.616-.943,1.677,1.677,0,0,0-1.047-.36H8.463Zm0,1.023H13.4a.706.706,0,0,1,.408.16.979.979,0,0,1,.224.24,15.667,15.667,0,0,0,.9,4.749l-2.654,2.582a.528.528,0,0,0-.08.64,17.75,17.75,0,0,0,7.363,7.155.527.527,0,0,0,.616-.072l2.67-2.6a20,20,0,0,0,4.653.807.543.543,0,0,1,.328.152.518.518,0,0,1,.16.288l-.032,4.341a.52.52,0,0,1-.16.312.64.64,0,0,1-.368.176c-6.077,0-10.8-1.7-14.07-4.828s-5.126-7.745-5.324-13.678a.533.533,0,0,1,.128-.264.744.744,0,0,1,.312-.16Z" transform="translate(0 -952.362)" fill="#313030" />
                                            </g>
                                        </svg>
                                    </label>
                                    <input type="tel" placeholder="Phone" required className="bg-transparent w-full" {...register("phone", { required: true })} />
                                </div>
                                {errors.phone && <span className="text-red-500">This field is required</span>}
                            </div>
                            <div className="flex gap-5 w-full mt-5 ContactSecondRow">
                                <div className="flex items-center justify-center gap-4 border-[#717171] py-1 w-full ContactInput">
                                    <label>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="20" viewBox="0 0 25 26.984">
                                            <g id="noun-email-5855540" transform="translate(-16.258 -13.028)">
                                                <path id="Path_39" data-name="Path 39" d="M151.692,261.151a2.465,2.465,0,0,1,.566,1.576v11.809a2.476,2.476,0,0,1-2.476,2.476H129.734a2.476,2.476,0,0,1-2.476-2.476V262.727a2.466,2.466,0,0,1,.534-1.536.363.363,0,0,1,.095-.167l2.781-2.78v-2.679a1.407,1.407,0,0,1,1.407-1.407h2.679l3.526-3.527a2.061,2.061,0,0,1,2.914,0l3.527,3.527h2.722a1.407,1.407,0,0,1,1.407,1.407v2.722l2.78,2.781a.365.365,0,0,1,.032.036A.394.394,0,0,1,151.692,261.151Zm-23.479.712a1.741,1.741,0,0,0-.228.864v11.809a1.749,1.749,0,0,0,1.749,1.749h20.048a1.749,1.749,0,0,0,1.749-1.749V262.727a1.739,1.739,0,0,0-.239-.883l-9.356,7.174,4.914,3.086a.364.364,0,1,1-.387.616l-5.143-3.23-1.362,1.044a.363.363,0,0,1-.443,0l-1.342-1.029-5.12,3.215a.364.364,0,0,1-.387-.616l4.891-3.071Zm2.454-2.591-2.013,2.013,2.013,1.544Zm5.114-5.114h7.91l-3.012-3.012a1.334,1.334,0,0,0-1.885,0Zm13.067,5.157V262.8l1.973-1.513Zm-9.112,10.472,8.385-6.446v-7.776a.68.68,0,0,0-.68-.68H132.075a.68.68,0,0,0-.68.68v7.8Z" transform="translate(-111 -237)" fill="#212121" fillRule="evenodd" />
                                            </g>
                                        </svg>
                                    </label>
                                    <input type="email" placeholder="Email" required className="bg-transparent w-full" {...register("email", { required: true })} />
                                </div>
                                {errors.email && <span className="text-red-500">This field is required</span>}

                                <div className="flex items-center justify-center gap-4 border-[#717171] py-1 w-full ContactInput">
                                    <label>
                                        {/* <svg xmlns="http://www.w3.org/2000/svg" width="25.506" height="26.506" viewBox="0 0 25.506 25.506">
                                            <g id="Group_1" data-name="Group 1" transform="translate(-643 -5504)">
                                                <g id="noun-comment-7411007" transform="translate(643 5504)">
                                                    <path id="Path_736" data-name="Path 736" d="M22.752,10.638A12.115,12.115,0,0,1,30.9,31.719a.32.32,0,0,0-.1.247.315.315,0,0,0,.121.239l3.355,2.664H22.752a12.115,12.115,0,1,1,0-24.231ZM35.505,22.753A12.753,12.753,0,1,0,22.752,35.506H35.186a.318.318,0,0,0,.2-.568l-3.782-3a12.716,12.716,0,0,0,3.9-9.182Z" transform="translate(-9.999 -10)" fillRule="evenodd" />
                                                </g>
                                                <text id="_" data-name="?" transform="translate(656 5523)" fill="#343434" fontSize="17" fontFamily="SegoeUI, Segoe UI" letterSpacing="0.33em"><tspan x="-3.81" y="0">?</tspan></text>
                                            </g>
                                        </svg> */}
                                        <img src='./img/enquiry.png' />
                                    </label>
                                    <select className="w-full bg-transparent" required {...register("enquiryType", { required: true })}>
                                        <option value="">Chose your query type</option>
                                        <option>Purchase</option>
                                        <option>Technical Solution</option>
                                        <option>Complaint</option>
                                    </select>
                                </div>
                                {errors.enquiryType && <span className="text-red-500">This field is required</span>}
                            </div>
                            <div className="flex gap-4 border-[#717171] items-center justify-center py-1 w-full ContactInput mt-5 ContactThirdRow">
                                <label>
                                    {/* <svg xmlns="http://www.w3.org/2000/svg" width="24.758" height="21.992" viewBox="0 0 24.758 21.992">
                                        <g id="noun-chat-1233718" transform="translate(-3.5 -8.6)">
                                            <path id="Path_41" data-name="Path 41" d="M26.1,8.6H5.627A2.134,2.134,0,0,0,3.5,10.727V22.96a2.134,2.134,0,0,0,2.127,2.127h7.047l6.834,5.452a.378.378,0,0,0,.16.053.16.16,0,0,0,.106-.027.306.306,0,0,0,.16-.239V25.087h6.2a2.134,2.134,0,0,0,2.127-2.127V10.727A2.174,2.174,0,0,0,26.1,8.6Zm1.6,14.36a1.6,1.6,0,0,1-1.6,1.6H19.642a.251.251,0,0,0-.266.266v4.973l-6.462-5.186a.378.378,0,0,0-.16-.053H5.627a1.6,1.6,0,0,1-1.6-1.6V10.727a1.6,1.6,0,0,1,1.6-1.6H26.1a1.6,1.6,0,0,1,1.6,1.6Z" />
                                            <path id="Path_42" data-name="Path 42" d="M25.229,30.038H40.317c.318,0,.529-.108.529-.269s-.212-.269-.529-.269H25.229c-.318,0-.529.108-.529.269S24.965,30.038,25.229,30.038Z" transform="translate(-17.702 -15.762)" />
                                            <path id="Path_43" data-name="Path 43" d="M25.229,30.038H40.317c.318,0,.529-.108.529-.269s-.212-.269-.529-.269H25.229c-.318,0-.529.108-.529.269S24.965,30.038,25.229,30.038Z" transform="translate(-17.702 -10.38)" />
                                        </g>
                                    </svg> */}
                                    <img src='./img/query.png' />
                                </label>
                                <input type="text" placeholder="Your Query" required className="bg-transparent w-full" {...register("message", { required: true })} />
                            </div>
                            {errors.message && <span className="text-red-500">This field is required</span>}

                            <div>
                                <input
                                    type="hidden"
                                    value={"Contact"}
                                    {...register("enquiry")}
                                />
                                <button type="submit" className="bg-[var(--red-color)] flex justify-center items-center lg:px-14 xs:w-full mt-10 py-2 font-extrabold font-20px text-white" disabled={loading}>
                                    {loading ? (
                                        <span className="loader"></span>
                                    ) : (
                                        "SUBMIT"
                                    )}
                                </button>
                            </div>
                            {message && (
                                <div className="flex py-2 mt-4 text-sm text-white" role="alert">
                                    <span className="sr-only">Info</span>
                                    <div>
                                        <span className="font-medium text-green-400 text-lg">{message}</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default ContactForm;