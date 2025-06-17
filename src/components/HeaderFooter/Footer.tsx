import React from "react";
import Link from "next/link";
import { FooterSection, Social } from "@/services/types/settingsType";

interface IPropsFooter {
  footer1?: FooterSection[];
  footer3?: FooterSection[];
  footerLogo?: string;
  copyright?: string;
  social?: Social;
  footerDescription?: string;
  footerAddress?: string;
  mailAddress?: string;
  mobileNumber?: string;
  tollFreeNumber?: string;
}

const Footer = ({
  footer1,
  footer3,
  footerLogo,
  copyright,
  social,
  footerDescription,
  footerAddress,
  mailAddress,
  mobileNumber,
  tollFreeNumber,
}: IPropsFooter) => {
  const WEB_BASE_URL = process.env.NEXT_PUBLIC_WEB_BASE_URL;
  return (
    <footer id="conatc-us">
      <div className="container_">
        <div className="footer-inner for-desktop-footer">
          <div className="footer-logo-sec">
            <Link href="/" className="footer-logo">
              <img src={footerLogo} alt="Home Logo Left" />
            </Link>
            <p className="established">{footerDescription}</p>
          </div>
          <div className="Quick-links">
            <h5>Quick Links</h5>
            <div className="Quick-links-inner">
              {footer1?.map((item, index) => {
                return (
                  <Link
                    key={index}
                    href={
                      item.link.startsWith("https")
                        ? item.link
                        : `${WEB_BASE_URL}${item.link}`
                    }
                    target={item.link.startsWith("https") ? "_blank" : "_self"}
                    rel={
                      item.link.startsWith("https")
                        ? "noopener noreferrer"
                        : undefined
                    }
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>
          <div className="footer-contact-info">
            <h5>Contact Info</h5>
            <div className="footer-contact-info-inner mr-[60px]">
              <li>{footerAddress}</li>
              <li>{mobileNumber}</li>
              <li>{tollFreeNumber} (Toll free number)</li>
              <li>{mailAddress}</li>
            </div>
          </div>
          <div className="footer-follow-us">
            <h5>Follow us on</h5>
            <div className="social-icons-main">
              <div className="social-icons">
                {social?.facebook && (
                  <Link href={social?.facebook} target="_blank">
                    <svg
                      id="noun-facebook-6719933"
                      xmlns="http://www.w3.org/2000/svg"
                      width="13.962"
                      height="22.551"
                      viewBox="0 0 13.962 22.551"
                    >
                      <path
                        id="Path_19"
                        data-name="Path 19"
                        d="M35.275,13.369h2.148a.538.538,0,0,0,.537-.537v-4.3A.538.538,0,0,0,37.423,8H34.2A5.913,5.913,0,0,0,28.3,13.906v2.728H24.537a.538.538,0,0,0-.537.537v4.252a.538.538,0,0,0,.537.537h3.385v8.054a.538.538,0,0,0,.537.537h4.483a.538.538,0,0,0,.537-.537V21.96H36.3a.537.537,0,0,0,.521-.4l1.12-4.3a.532.532,0,0,0-.094-.465.538.538,0,0,0-.424-.21H33.668V14.977a1.613,1.613,0,0,1,1.611-1.611Zm-2.148,4.3h3.6l-.84,3.222H32.94a.538.538,0,0,0-.537.537v8.054H28.994V21.423a.538.538,0,0,0-.537-.537H25.072V17.708H28.83a.538.538,0,0,0,.537-.537V13.906A4.838,4.838,0,0,1,34.2,9.074h2.685V12.3H35.274a2.688,2.688,0,0,0-2.685,2.685v2.148a.538.538,0,0,0,.537.537Z"
                        transform="translate(-24 -8)"
                      />
                    </svg>
                  </Link>
                )}
                {social?.twitter && (
                  <Link href={social.twitter} target="_blank">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="17.173"
                      height="17.188"
                      viewBox="0 0 17.173 17.188"
                    >
                      <path
                        id="X_logo_2023_original"
                        d="M10.222,7.279,16.616,0H15.1L9.547,6.319,5.114,0H0L6.7,9.556,0,17.187H1.515l5.862-6.674,4.683,6.674h5.114M2.061,1.119H4.388L15.1,16.124H12.773"
                      />
                    </svg>
                  </Link>
                )}
                {social?.instagram && (
                  <Link href={social.instagram} target="_blank">
                    <svg
                      id="noun-camera-4834186"
                      xmlns="http://www.w3.org/2000/svg"
                      width="18.598"
                      height="20"
                      viewBox="0 0 18.598 18.598"
                    >
                      <path
                        id="Path_20"
                        data-name="Path 20"
                        d="M17.153,1.263H3.971A2.712,2.712,0,0,0,1.263,3.971V17.153a2.712,2.712,0,0,0,2.708,2.708H17.153a2.712,2.712,0,0,0,2.708-2.708V3.971a2.712,2.712,0,0,0-2.708-2.708Zm1.836,15.89a1.839,1.839,0,0,1-1.836,1.836H3.971a1.839,1.839,0,0,1-1.836-1.836V3.971A1.839,1.839,0,0,1,3.971,2.135H17.153a1.839,1.839,0,0,1,1.836,1.836ZM10.562,4.445a6.118,6.118,0,1,0,6.118,6.118A6.118,6.118,0,0,0,10.562,4.445Zm0,11.363a5.246,5.246,0,1,1,5.246-5.246A5.246,5.246,0,0,1,10.562,15.808Z"
                        transform="translate(-1.263 -1.263)"
                      />
                    </svg>
                  </Link>
                )}
                {social?.linkedin && (
                  <Link href={social.linkedin} target="_blank">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      xmlnsXlink="http://www.w3.org/1999/xlink"
                      width="20"
                      height="19"
                      viewBox="0 0 20 19"
                    >
                      <defs>
                        <pattern
                          id="pattern"
                          preserveAspectRatio="none"
                          width="100%"
                          height="100%"
                          viewBox="0 0 512 512"
                        >
                          <image
                            width="512"
                            height="512"
                            xlinkHref="data:image/png;base64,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"
                          />
                        </pattern>
                      </defs>
                      <rect
                        id="linkedin_1_"
                        data-name="linkedin (1)"
                        width="20"
                        height="19"
                        fill="url(#pattern)"
                      />
                    </svg>
                  </Link>
                )}
                {social?.youtube && (
                  <Link href={social.youtube} target="_blank">
                    <svg
                      id="noun-youtube-5176591"
                      xmlns="http://www.w3.org/2000/svg"
                      width="22.421"
                      height="16.722"
                      viewBox="0 0 22.421 16.722"
                    >
                      <path
                        id="Path_11"
                        data-name="Path 11"
                        d="M36.542,25.02H18.879A2.382,2.382,0,0,0,16.5,27.4V39.363a2.382,2.382,0,0,0,2.379,2.379H36.542a2.382,2.382,0,0,0,2.379-2.379V27.4A2.382,2.382,0,0,0,36.542,25.02Zm1.375,14.34a1.375,1.375,0,0,1-1.375,1.375H18.879A1.375,1.375,0,0,1,17.5,39.36V27.4a1.375,1.375,0,0,1,1.375-1.375H36.542A1.375,1.375,0,0,1,37.917,27.4Z"
                        transform="translate(-16.5 -25.02)"
                        fill="#363636"
                      />
                      <path
                        id="Path_12"
                        data-name="Path 12"
                        d="M46.576,40.215,40.1,37.256a1.316,1.316,0,0,0-1.079,0,.838.838,0,0,0-.54.742v5.921a.838.838,0,0,0,.54.742,1.316,1.316,0,0,0,1.079,0L46.576,41.7a.782.782,0,0,0,0-1.487ZM39.6,43.857v-5.8l6.346,2.9Z"
                        transform="translate(-31.587 -32.597)"
                        fill="#363636"
                      />
                    </svg>
                  </Link>
                )}
                {social?.whatsapp && (
                  <Link href={social.whatsapp} target="_blank">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 448 512"
                      width="24"
                      height="24"
                      fill="currentColor"
                    >
                      {/* Font Awesome WhatsApp Icon */}
                      <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
                    </svg>
                  </Link>
                )}
              </div>
              <div className="footer-social-icon-content">
                {footer3?.map((item, index) => {
                  return (
                    <Link key={index} href={item.link}>
                      {item.name}
                    </Link>
                  );
                })}
                <p
                  className="copyright-text"
                  style={{ textAlign: "end", color: "#3e3e3e" }}
                >
                  {copyright}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="for-mobile-footer">
          <Link href="#" className="mobile-footer-logo">
            <img src="/img/birlanu-logo.png" alt="" />
          </Link>
          <ul className="mobile-second-ul">
            {footer1?.map((item, index) => {
              return (
                <Link
                  key={index}
                  href={item.link}
                  target={
                    item.clickable && item.link.startsWith("https")
                      ? "_blank"
                      : "_self"
                  }
                  rel={
                    item.clickable && item.link.startsWith("https")
                      ? "noopener noreferrer"
                      : undefined
                  }
                >
                  {item.name}
                </Link>
              );
            })}
          </ul>
          <div className="footer-follow-us">
            <h5>Follow us on</h5>
            <div className="social-icons-main">
              <div className="social-icons">
                {social?.facebook && (
                  <Link href={social?.facebook} target="_blank">
                    <svg
                      id="noun-facebook-6719933"
                      xmlns="http://www.w3.org/2000/svg"
                      width="13.962"
                      height="22.551"
                      viewBox="0 0 13.962 22.551"
                    >
                      <path
                        id="Path_19"
                        data-name="Path 19"
                        d="M35.275,13.369h2.148a.538.538,0,0,0,.537-.537v-4.3A.538.538,0,0,0,37.423,8H34.2A5.913,5.913,0,0,0,28.3,13.906v2.728H24.537a.538.538,0,0,0-.537.537v4.252a.538.538,0,0,0,.537.537h3.385v8.054a.538.538,0,0,0,.537.537h4.483a.538.538,0,0,0,.537-.537V21.96H36.3a.537.537,0,0,0,.521-.4l1.12-4.3a.532.532,0,0,0-.094-.465.538.538,0,0,0-.424-.21H33.668V14.977a1.613,1.613,0,0,1,1.611-1.611Zm-2.148,4.3h3.6l-.84,3.222H32.94a.538.538,0,0,0-.537.537v8.054H28.994V21.423a.538.538,0,0,0-.537-.537H25.072V17.708H28.83a.538.538,0,0,0,.537-.537V13.906A4.838,4.838,0,0,1,34.2,9.074h2.685V12.3H35.274a2.688,2.688,0,0,0-2.685,2.685v2.148a.538.538,0,0,0,.537.537Z"
                        transform="translate(-24 -8)"
                      />
                    </svg>
                  </Link>
                )}
                {social?.twitter && (
                  <Link href={social?.twitter} target="_blank">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="17.173"
                      height="17.188"
                      viewBox="0 0 17.173 17.188"
                    >
                      <path
                        id="X_logo_2023_original"
                        d="M10.222,7.279,16.616,0H15.1L9.547,6.319,5.114,0H0L6.7,9.556,0,17.187H1.515l5.862-6.674,4.683,6.674h5.114M2.061,1.119H4.388L15.1,16.124H12.773"
                      />
                    </svg>
                  </Link>
                )}
                {social?.instagram && (
                  <Link href={social?.instagram} target="_blank">
                    <svg
                      id="noun-camera-4834186"
                      xmlns="http://www.w3.org/2000/svg"
                      width="18.598"
                      height="20"
                      viewBox="0 0 18.598 18.598"
                    >
                      <path
                        id="Path_20"
                        data-name="Path 20"
                        d="M17.153,1.263H3.971A2.712,2.712,0,0,0,1.263,3.971V17.153a2.712,2.712,0,0,0,2.708,2.708H17.153a2.712,2.712,0,0,0,2.708-2.708V3.971a2.712,2.712,0,0,0-2.708-2.708Zm1.836,15.89a1.839,1.839,0,0,1-1.836,1.836H3.971a1.839,1.839,0,0,1-1.836-1.836V3.971A1.839,1.839,0,0,1,3.971,2.135H17.153a1.839,1.839,0,0,1,1.836,1.836ZM10.562,4.445a6.118,6.118,0,1,0,6.118,6.118A6.118,6.118,0,0,0,10.562,4.445Zm0,11.363a5.246,5.246,0,1,1,5.246-5.246A5.246,5.246,0,0,1,10.562,15.808Z"
                        transform="translate(-1.263 -1.263)"
                      />
                    </svg>
                  </Link>
                )}
                {social?.linkedin && (
                  <Link href={social?.linkedin} target="_blank">
                    <img src="/img/linkedin-icon.png" alt="" />
                  </Link>
                )}
                {social?.youtube && (
                  <Link href={social?.youtube} target="_blank">
                    <svg
                      id="noun-youtube-5176591"
                      xmlns="http://www.w3.org/2000/svg"
                      width="22.421"
                      height="16.722"
                      viewBox="0 0 22.421 16.722"
                    >
                      <path
                        id="Path_11"
                        data-name="Path 11"
                        d="M36.542,25.02H18.879A2.382,2.382,0,0,0,16.5,27.4V39.363a2.382,2.382,0,0,0,2.379,2.379H36.542a2.382,2.382,0,0,0,2.379-2.379V27.4A2.382,2.382,0,0,0,36.542,25.02Zm1.375,14.34a1.375,1.375,0,0,1-1.375,1.375H18.879A1.375,1.375,0,0,1,17.5,39.36V27.4a1.375,1.375,0,0,1,1.375-1.375H36.542A1.375,1.375,0,0,1,37.917,27.4Z"
                        transform="translate(-16.5 -25.02)"
                        fill="#363636"
                      />
                      <path
                        id="Path_12"
                        data-name="Path 12"
                        d="M46.576,40.215,40.1,37.256a1.316,1.316,0,0,0-1.079,0,.838.838,0,0,0-.54.742v5.921a.838.838,0,0,0,.54.742,1.316,1.316,0,0,0,1.079,0L46.576,41.7a.782.782,0,0,0,0-1.487ZM39.6,43.857v-5.8l6.346,2.9Z"
                        transform="translate(-31.587 -32.597)"
                        fill="#363636"
                      />
                    </svg>
                  </Link>
                )}
                {social?.whatsapp && (
                  <Link href={social?.whatsapp} target="_blank">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 448 512"
                      width="24"
                      height="24"
                      fill="currentColor"
                    >
                      {/* Font Awesome WhatsApp Icon */}
                      <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
                    </svg>
                  </Link>
                )}
              </div>
            </div>
            <p>{copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
