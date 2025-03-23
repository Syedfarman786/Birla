import { MeetingsData } from "@/services/types/boardMeetingPageType";
import Link from "next/link";
import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFileAudio, faExternalLinkAlt } from '@fortawesome/free-solid-svg-icons';

interface IPropsQuarter {
    quarterData?: MeetingsData[]
}

const QuarterSec = ({ quarterData }: IPropsQuarter) => {

    // console.log(quarterData, "---------quarterData")

    return (
        <>
            <section>
                {quarterData?.map((item, index) => {
                    return (
                        <div className="QuarSec mt-12 mb-20 xs:mb-10" key={index}>
                            <div className="container_">
                                {item.pdfs.length > 0 ? (
                                    <h4 className="main-heading mb-10 xs:text-[20px]">{item.name}</h4>
                                ) : (
                                    <h4 className="text-center text-3xl text-[--red-color] mb-10 xs:text-[20px]">{item.name}</h4>
                                )}
                                {item.pdfs.length === 1 ? (
                                    <div className="QuarterGridSecInner lg:flex">
                                        {item.pdfs.map((item,index) => {
                                            return (
                                                <div className="QuarterGridCard lg:w-[50%] lg:mx-auto" key={index}>
                                                    <h6 className="text-[25px] min-h-[50px] text-center mb-3">{item.title}</h6>
                                                    {item.externalLink ? (
                                                        <Link href={item.externalLink} target="_blank" className="click-btn">
                                                            <FontAwesomeIcon icon={faExternalLinkAlt} className="text-[--red-color] text-xl" />
                                                            Click Here
                                                        </Link>
                                                    ) : (
                                                        <Link href={item.pdf} download target="_blank" rel="noopener noreferrer" className="main-btn">
                                                            {item.ext === "pdf" ? (
                                                                <>
                                                                    <svg xmlns="http://www.w3.org/2000/svg" width="25.582" height="35.006" viewBox="0 0 25.582 35.006">
                                                                        <g id="noun-pdf-2996524" transform="translate(-14 -0.737)">
                                                                            <path id="Path_772" data-name="Path 772" d="M16.7.737A2.7,2.7,0,0,0,14,3.427V33.053a2.7,2.7,0,0,0,2.7,2.691H36.884a2.7,2.7,0,0,0,2.7-2.691V10.677a.673.673,0,0,0-.188-.467L30.475.943A.673.673,0,0,0,29.99.737H16.7Zm0,1.346H28.811v8.752a.673.673,0,0,0,.673.673h8.752V33.053A1.349,1.349,0,0,1,36.884,34.4H16.7a1.349,1.349,0,0,1-1.351-1.344V3.427A1.349,1.349,0,0,1,16.7,2.083Zm13.459.471,7.321,7.607H30.157V2.554Zm-3.64,8.229a2.205,2.205,0,0,0-.563.071c-.527.132-1.376.647-1.134,2.615a13.687,13.687,0,0,0,.9,3.17c-.254.795-.536,1.626-.814,2.444-.262.77-.533,1.566-.774,2.316h0c-.193.6-.37,1.171-.538,1.709-.235.754-.447,1.437-.656,2.056-3.6,2.044-5.037,3.814-5.125,4.9a1.12,1.12,0,0,0,.474,1.055,1.307,1.307,0,0,0,.749.211,3.011,3.011,0,0,0,1.325-.373c1.943-.971,2.86-2.578,3.678-4.867.691-.378,1.474-.774,2.362-1.183a18.933,18.933,0,0,1,3.592-1.279,5.373,5.373,0,0,0,3.531,2.014c1.25,0,2.132-.413,2.419-1.133a1.423,1.423,0,0,0-.433-1.579,4.824,4.824,0,0,0-3.432-.94,11.159,11.159,0,0,0-1.6.17,23.748,23.748,0,0,1-3.328-5.584c.848-2.737,1.158-4.525.385-5.365a1.35,1.35,0,0,0-1.014-.431Zm-.01,1.345a.183.183,0,0,0,.035,0c.024.03.27.389-.172,2.241a8.145,8.145,0,0,1-.213-1.064c-.1-.808.043-1.124.124-1.145a.935.935,0,0,1,.226-.033Zm.026,6.341A23.9,23.9,0,0,0,29.02,22.5a21.38,21.38,0,0,0-3.185,1.19q-.623.288-1.191.571.115-.366.234-.75c.166-.534.342-1.1.534-1.7h0c.238-.74.507-1.53.767-2.295q.184-.54.354-1.048Zm5.649,4.869a4.565,4.565,0,0,1,2.071.352.956.956,0,0,1,.426.339,1.706,1.706,0,0,1-1.156.27,3.138,3.138,0,0,1-1.893-.933c.2-.016.379-.025.552-.028ZM22.112,27.25a5.083,5.083,0,0,1-2.354,2.506,2.425,2.425,0,0,1-.541.206A8.2,8.2,0,0,1,22.112,27.25Z" fill="#f3888c" />
                                                                        </g>
                                                                    </svg>
                                                                    Download PDF
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <FontAwesomeIcon icon={faFileAudio} className="text-[--red-color] text-3xl" />
                                                                    Download Audio
                                                                </>
                                                            )}
                                                        </Link>
                                                    )}
                                                </div>
                                            )
                                        })}
                                    </div>
                                ) : (

                                    <div className="QuarterGridSecInner grid grid-cols-2 gap-x-20 gap-y-10 container_">
                                        {item.pdfs.map((item, index) => {
                                            return (
                                                <div className="QuarterGridCard" key={index}>
                                                    <h6 className="text-[25px] sm:min-h-[auto] min-h-[70px] text-center mb-3">{item.title}</h6>
                                                    {item.externalLink ? (
                                                        <Link href={item.externalLink} target="_blank" className="click-btn">
                                                            <FontAwesomeIcon icon={faExternalLinkAlt} className="text-[--red-color] text-xl" />
                                                            Click Here
                                                        </Link>
                                                    ) : (
                                                        <Link href={item.pdf} download target="_blank" rel="noopener noreferrer" className="main-btn">
                                                            {item.ext === "pdf" ? (
                                                                <>
                                                                    <svg xmlns="http://www.w3.org/2000/svg" width="25.582" height="35.006" viewBox="0 0 25.582 35.006">
                                                                        <g id="noun-pdf-2996524" transform="translate(-14 -0.737)">
                                                                            <path id="Path_772" data-name="Path 772" d="M16.7.737A2.7,2.7,0,0,0,14,3.427V33.053a2.7,2.7,0,0,0,2.7,2.691H36.884a2.7,2.7,0,0,0,2.7-2.691V10.677a.673.673,0,0,0-.188-.467L30.475.943A.673.673,0,0,0,29.99.737H16.7Zm0,1.346H28.811v8.752a.673.673,0,0,0,.673.673h8.752V33.053A1.349,1.349,0,0,1,36.884,34.4H16.7a1.349,1.349,0,0,1-1.351-1.344V3.427A1.349,1.349,0,0,1,16.7,2.083Zm13.459.471,7.321,7.607H30.157V2.554Zm-3.64,8.229a2.205,2.205,0,0,0-.563.071c-.527.132-1.376.647-1.134,2.615a13.687,13.687,0,0,0,.9,3.17c-.254.795-.536,1.626-.814,2.444-.262.77-.533,1.566-.774,2.316h0c-.193.6-.37,1.171-.538,1.709-.235.754-.447,1.437-.656,2.056-3.6,2.044-5.037,3.814-5.125,4.9a1.12,1.12,0,0,0,.474,1.055,1.307,1.307,0,0,0,.749.211,3.011,3.011,0,0,0,1.325-.373c1.943-.971,2.86-2.578,3.678-4.867.691-.378,1.474-.774,2.362-1.183a18.933,18.933,0,0,1,3.592-1.279,5.373,5.373,0,0,0,3.531,2.014c1.25,0,2.132-.413,2.419-1.133a1.423,1.423,0,0,0-.433-1.579,4.824,4.824,0,0,0-3.432-.94,11.159,11.159,0,0,0-1.6.17,23.748,23.748,0,0,1-3.328-5.584c.848-2.737,1.158-4.525.385-5.365a1.35,1.35,0,0,0-1.014-.431Zm-.01,1.345a.183.183,0,0,0,.035,0c.024.03.27.389-.172,2.241a8.145,8.145,0,0,1-.213-1.064c-.1-.808.043-1.124.124-1.145a.935.935,0,0,1,.226-.033Zm.026,6.341A23.9,23.9,0,0,0,29.02,22.5a21.38,21.38,0,0,0-3.185,1.19q-.623.288-1.191.571.115-.366.234-.75c.166-.534.342-1.1.534-1.7h0c.238-.74.507-1.53.767-2.295q.184-.54.354-1.048Zm5.649,4.869a4.565,4.565,0,0,1,2.071.352.956.956,0,0,1,.426.339,1.706,1.706,0,0,1-1.156.27,3.138,3.138,0,0,1-1.893-.933c.2-.016.379-.025.552-.028ZM22.112,27.25a5.083,5.083,0,0,1-2.354,2.506,2.425,2.425,0,0,1-.541.206A8.2,8.2,0,0,1,22.112,27.25Z" fill="#f3888c" />
                                                                        </g>
                                                                    </svg>
                                                                    Download PDF
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <FontAwesomeIcon icon={faFileAudio} className="text-[--red-color] text-3xl py-1" />
                                                                    Download Audio
                                                                </>
                                                            )}
                                                        </Link>
                                                    )}
                                                </div>
                                            )
                                        })}
                                    </div>
                                )}
                            </div>
                        </div>
                    )
                })}
            </section>
        </>
    )
}

export default QuarterSec;

