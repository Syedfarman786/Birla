"use client";
import { PageService } from "@/services/api/endpoints/pageService";
import { ContactFormInfo } from "@/services/types/contactPageType";
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { usePathname } from "next/navigation";

interface ContactUsResponse {
  msg: string;
  error: boolean;
  status: number;
}

interface IPropsContactForm {
  contactForm?: ContactFormInfo;
}

const ContactForm = ({ contactForm }: IPropsContactForm) => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const pathname = usePathname();

  useEffect(() => {
    if (pathname === "/") {
      setValue("source", "home");
    } else {
      setValue("source", pathname || "");
    }
  }, [pathname, setValue]);

  if (!contactForm?.status) return null;

  const onSubmit = async (data: object) => {
    setLoading(true);
    setMessage(null);

    try {
      const response = await PageService.postPageContent<ContactUsResponse>(
        "contact/enquiry",
        data
      );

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
                    <img src="./img/name.png" />
                  </label>
                  <input
                    type="text"
                    placeholder="Name"
                    required
                    className="bg-transparent w-full"
                    {...register("name", { required: true })}
                  />
                </div>
                {errors.name && (
                  <span className="text-red-500">This field is required</span>
                )}
                <div className="flex items-center justify-center gap-4 border-[#717171] py-1 w-full ContactInput">
                  <label>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 22 20.977"
                    >
                      <g id="noun-phone-850921" transform="translate(-7 -9)">
                        <path
                          id="Path_38"
                          data-name="Path 38"
                          d="M8.463,961.362a1.493,1.493,0,0,0-1.039.456A1.793,1.793,0,0,0,7,962.873c.209,6.117,2.142,11.01,5.636,14.357s8.528,5.119,14.813,5.108a1.936,1.936,0,0,0,1.047-.472,1.465,1.465,0,0,0,.472-1.031q.016-2.186.032-4.373a1.435,1.435,0,0,0-.48-1,1.5,1.5,0,0,0-1.039-.44,21.707,21.707,0,0,1-4.677-.839.521.521,0,0,0-.48.128l-2.59,2.51a16.149,16.149,0,0,1-6.451-6.267l2.574-2.494a.523.523,0,0,0,.136-.5,16.905,16.905,0,0,1-.959-4.892,1.441,1.441,0,0,0-.616-.943,1.677,1.677,0,0,0-1.047-.36H8.463Zm0,1.023H13.4a.706.706,0,0,1,.408.16.979.979,0,0,1,.224.24,15.667,15.667,0,0,0,.9,4.749l-2.654,2.582a.528.528,0,0,0-.08.64,17.75,17.75,0,0,0,7.363,7.155.527.527,0,0,0,.616-.072l2.67-2.6a20,20,0,0,0,4.653.807.543.543,0,0,1,.328.152.518.518,0,0,1,.16.288l-.032,4.341a.52.52,0,0,1-.16.312.64.64,0,0,1-.368.176c-6.077,0-10.8-1.7-14.07-4.828s-5.126-7.745-5.324-13.678a.533.533,0,0,1,.128-.264.744.744,0,0,1,.312-.16Z"
                          transform="translate(0 -952.362)"
                          fill="#313030"
                        />
                      </g>
                    </svg>
                  </label>
                  <input
                    type="tel"
                    placeholder="Phone"
                    required
                    className="bg-transparent w-full"
                    {...register("phone", { required: true })}
                  />
                </div>
                {errors.phone && (
                  <span className="text-red-500">This field is required</span>
                )}
              </div>
              <div className="flex gap-5 w-full mt-5 ContactSecondRow">
                <div className="flex items-center justify-center gap-4 border-[#717171] py-1 w-full ContactInput">
                  <label>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="20"
                      viewBox="0 0 25 26.984"
                    >
                      <g
                        id="noun-email-5855540"
                        transform="translate(-16.258 -13.028)"
                      >
                        <path
                          id="Path_39"
                          data-name="Path 39"
                          d="M151.692,261.151a2.465,2.465,0,0,1,.566,1.576v11.809a2.476,2.476,0,0,1-2.476,2.476H129.734a2.476,2.476,0,0,1-2.476-2.476V262.727a2.466,2.466,0,0,1,.534-1.536.363.363,0,0,1,.095-.167l2.781-2.78v-2.679a1.407,1.407,0,0,1,1.407-1.407h2.679l3.526-3.527a2.061,2.061,0,0,1,2.914,0l3.527,3.527h2.722a1.407,1.407,0,0,1,1.407,1.407v2.722l2.78,2.781a.365.365,0,0,1,.032.036A.394.394,0,0,1,151.692,261.151Zm-23.479.712a1.741,1.741,0,0,0-.228.864v11.809a1.749,1.749,0,0,0,1.749,1.749h20.048a1.749,1.749,0,0,0,1.749-1.749V262.727a1.739,1.739,0,0,0-.239-.883l-9.356,7.174,4.914,3.086a.364.364,0,1,1-.387.616l-5.143-3.23-1.362,1.044a.363.363,0,0,1-.443,0l-1.342-1.029-5.12,3.215a.364.364,0,0,1-.387-.616l4.891-3.071Zm2.454-2.591-2.013,2.013,2.013,1.544Zm5.114-5.114h7.91l-3.012-3.012a1.334,1.334,0,0,0-1.885,0Zm13.067,5.157V262.8l1.973-1.513Zm-9.112,10.472,8.385-6.446v-7.776a.68.68,0,0,0-.68-.68H132.075a.68.68,0,0,0-.68.68v7.8Z"
                          transform="translate(-111 -237)"
                          fill="#212121"
                          fillRule="evenodd"
                        />
                      </g>
                    </svg>
                  </label>
                  <input
                    type="email"
                    placeholder="Email"
                    required
                    className="bg-transparent w-full"
                    {...register("email", { required: true })}
                  />
                </div>
                {errors.email && (
                  <span className="text-red-500">This field is required</span>
                )}

                <div className="flex items-center justify-center gap-4 border-[#717171] py-1 w-full ContactInput">
                  <label>
                    <img src="./img/enquiry.png" />
                  </label>
                  <select
                    className="w-full bg-transparent"
                    required
                    {...register("enquiryType", { required: true })}
                  >
                    <option value="">Chose your query type</option>
                    <option>Purchase</option>
                    <option>Technical Solution</option>
                    <option>Complaint</option>
                  </select>
                </div>
                {errors.enquiryType && (
                  <span className="text-red-500">This field is required</span>
                )}
              </div>
              <div className="flex gap-4 border-[#717171] items-center justify-center py-1 w-full ContactInput mt-5 ContactThirdRow">
                <label>
                  <img src="./img/query.png" />
                </label>
                <input
                  type="text"
                  placeholder="Your Query"
                  required
                  className="bg-transparent w-full"
                  {...register("message", { required: true })}
                />
              </div>
              {errors.message && (
                <span className="text-red-500">This field is required</span>
              )}

              <div>
                <input
                  type="hidden"
                  value={"Contact"}
                  {...register("enquiry")}
                />

                <input type="hidden" value={"Home"} {...register("source")} />

                <button
                  type="submit"
                  className="bg-[var(--red-color)] flex justify-center items-center lg:px-14 xs:w-full mt-10 py-2 font-extrabold font-20px text-white"
                  disabled={loading}
                >
                  {loading ? <span className="loader"></span> : "SUBMIT"}
                </button>
              </div>
              {message && (
                <div className="flex py-2 mt-4 text-sm text-white" role="alert">
                  <span className="sr-only">Info</span>
                  <div>
                    <span className="font-medium text-green-400 text-lg">
                      {message}
                    </span>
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
