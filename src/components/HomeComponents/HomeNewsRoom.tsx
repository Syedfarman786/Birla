"use client";
import React, { useEffect, useRef, useState } from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Newsroom } from '@/services/types/homePageTypes';
import Link from 'next/link';

// interface IPropsNewsroom {
//   homeNewsroomData?: Newsroom
// }

// const HomeNewsRoom = ({ homeNewsroomData }: IPropsNewsroom) => {

//   const sliderRef = useRef<Slider>(null);
//   const [isMobile, setIsMobile] = useState<boolean>(false);

//   useEffect(() => {
//     if (typeof window !== 'undefined') {
//       const handleResize = () => setIsMobile(window.innerWidth <= 768);

//       setIsMobile(window.innerWidth <= 768);

//       window.addEventListener('resize', handleResize);
//       return () => window.removeEventListener('resize', handleResize);
//     }
//   }, []);

//   function PrevArrow({ onClick }: { onClick: () => void }) {
//     return (
//       <div className="slider-left-btn" onClick={onClick}>
//         <svg
//           id="noun-arrow-3134195"
//           xmlns="http://www.w3.org/2000/svg"
//           width="12"
//           height="22.703"
//           viewBox="0 0 12 22.703"
//         >
//           <path
//             id="Path_1"
//             data-name="Path 1"
//             d="M35.32,22.445a.644.644,0,0,1-.454.191.622.622,0,0,1-.454-.191l-10.7-10.7a.638.638,0,0,1,0-.907l10.7-10.7a.642.642,0,1,1,.907.907L25.074,11.292,35.32,21.538a.64.64,0,0,1,0,.907Z"
//             transform="translate(-23.523 0.067)"
//             fill="#717171"
//           />
//         </svg>
//       </div>
//     )
//   };
//   function NextArrow({ onClick }: { onClick: () => void }) {
//     return (
//       <div className="slider-right-btn" onClick={onClick}>
//         <svg
//           xmlns="http://www.w3.org/2000/svg"
//           width="12"
//           height="22.703"
//           viewBox="0 0 12 22.703"
//         >
//           <g id="noun-arrow-3134195" transform="translate(-23.523 0.067)">
//             <path
//               id="Path_1"
//               data-name="Path 1"
//               d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z"
//               transform="translate(0 0)"
//               fill="#717171"
//             />
//           </g>
//         </svg>
//       </div>
//     )
//   };
//   const settings = {
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     centerMode: true,
//     arrows: true,
//     dots: false,
//     speed: 300,
//     centerPadding: '0px',
//     infinite: true,
//     autoplaySpeed: 5000,
//     autoplay: false,
//     prevArrow: <PrevArrow onClick={() => { }} />,
//     nextArrow: <NextArrow onClick={() => { }} />
//   };

//   const chunkArray = (arr: any[], chunkSize: number) => {
//     const result = [];
//     for (let i = 0; i < arr.length; i += chunkSize) {
//       result.push(arr.slice(i, i + chunkSize));
//     }
//     return result;
//   };

//   const groupedNews = chunkArray(homeNewsroomData?.news || [], 3);

//   return (
//     <section className="Newsroom-sec home-newsroom-sec HomeNewsroomSec" id="newsroom-sec">
//       <div className="container_">
//         <div className="newsroom-sec-heading">
//           <h2 className="main-heading">Newsroom</h2>
//         </div>
//         <div className="newsroom-sec-inner">
//           <div className="newsroom-left newsletter-left-for-desktop">
//             {homeNewsroomData?.pin.thumbnail && (
//               <img src={homeNewsroomData?.pin.thumbnail} alt="newsroom left" />
//             )}
//             <span>{homeNewsroomData?.pin.date}</span>
//             <h6>{homeNewsroomData?.pin.title}</h6>
//             <p>
//               {homeNewsroomData?.pin.shortDescription}
//             </p>
//             <Link href={homeNewsroomData?.pin.link || ""} target="_blank" rel="noopener noreferrer" className="main-btn">
//               Read more
//             </Link>
//           </div>
//           <div className="newsroom-left newsletter-left-for-mobile">
//             {isMobile ? (
//               <Slider ref={sliderRef} {...settings} className="news-left-slider-for-mobile-devices news-letter-mobile-slider">
//                 {homeNewsroomData?.news.map((item, index) => {
//                   return (
//                     <div key={index}>
//                       {homeNewsroomData?.pin.thumbnail && (
//                         <img src={item.thumbnail} alt="newsroom mobile left" />
//                       )}
//                       <span>{item.date}</span>
//                       <h6>{item.title}</h6>
//                       <p>{item.shortDescription}</p>
//                       <Link href={item.link || ""} target="_blank" rel="noopener noreferrer" className="main-btn">
//                         Read more
//                       </Link>
//                     </div>
//                   )
//                 })}
//               </Slider>
//             ) : (
//               <>
//                 <div>
//                   {homeNewsroomData?.pin.thumbnail && (
//                     <img src={homeNewsroomData.pin.thumbnail} alt="newsroom mobile left" />
//                   )}
//                 </div>
//                 <span>{homeNewsroomData?.pin.date}</span>
//                 <h6>{homeNewsroomData?.pin.title}</h6>
//                 <p>{homeNewsroomData?.pin.shortDescription}</p>
//                 <Link href={homeNewsroomData?.pin.link || ""} target="_blank" rel="noopener noreferrer" className="main-btn">
//                   Read more
//                 </Link>
//               </>
//             )}
//           </div>
//           <div className="newsroom-right">
//             <Slider ref={sliderRef} {...settings} className="newsroom-right-slide-slider">
//               {groupedNews.map((group, groupIndex) => (
//                 <div key={groupIndex}>
//                   {group.map((item, index) => (
//                     <div key={item.id || `news-${groupIndex}-${index}`} className="newsroom-slides">
//                       <div className="newsroom-slide-img">
//                         {item.thumbnail && (
//                           <img src={item.thumbnail} alt={`news-img-${groupIndex}-${index}`} />
//                         )}
//                       </div>
//                       <div className="newsroom-right-content">
//                         <div className="newsroom-right-content-inner">
//                           <span>{item.date}</span>
//                           <h6>{item.title}</h6>
//                           <Link href={item.link !== null ? item.link : "#"} target="_blank" rel="noopener noreferrer">
//                             Read more
//                           </Link>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               ))}
//             </Slider>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HomeNewsRoom;

interface IPropsNewsroom {
  homeNewsroomData?: Newsroom;
}

const HomeNewsRoom = ({ homeNewsroomData }: IPropsNewsroom) => {
  const sliderRef = useRef<Slider>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const handleResize = () => setIsMobile(window.innerWidth <= 768);
      handleResize();
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  const PrevArrow = ({ onClick }: { onClick?: () => void }) => (
    <div className="slider-left-btn" onClick={onClick}>
      <svg width="12" height="22.703" viewBox="0 0 12 22.703" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M35.32,22.445a.644.644,0,0,1-.454.191.622.622,0,0,1-.454-.191l-10.7-10.7a.638.638,0,0,1,0-.907l10.7-10.7a.642.642,0,1,1,.907.907L25.074,11.292,35.32,21.538a.64.64,0,0,1,0,.907Z"
          transform="translate(-23.523 0.067)"
          fill="#717171"
        />
      </svg>
    </div>
  );

  const NextArrow = ({ onClick }: { onClick?: () => void }) => (
    <div className="slider-right-btn" onClick={onClick}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="12"
        height="22.703"
        viewBox="0 0 12 22.703"
      >
        <g id="noun-arrow-3134195" transform="translate(-23.523 0.067)">
          <path
            id="Path_1"
            data-name="Path 1"
            d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z"
            transform="translate(0 0)"
            fill="#717171"
          />
        </g>
      </svg>
    </div>
  );

  const settings = {
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: true,
    arrows: true,
    dots: false,
    speed: 300,
    centerPadding: '0px',
    infinite: true,
    autoplaySpeed: 5000,
    autoplay: false,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />
  };

  const chunkArray = <T,>(arr: T[], chunkSize: number): T[][] => {
    const result: T[][] = [];
    for (let i = 0; i < arr.length; i += chunkSize) {
      result.push(arr.slice(i, i + chunkSize));
    }
    return result;
  };

  const groupedNews = chunkArray(homeNewsroomData?.news || [], 3);

  const PinContent = ({
    thumbnail,
    date,
    title,
    shortDescription,
    link
  }: {
    thumbnail?: string;
    date?: string;
    title?: string;
    shortDescription?: string;
    link?: string;
  }) => (
    <>
      {thumbnail && <img src={thumbnail} alt="newsroom" />}
      <span>{date}</span>
      <h6>{title}</h6>
      <p>{shortDescription}</p>
      <Link href={link || "#"} target="_blank" rel="noopener noreferrer" className="main-btn">
        Read more
      </Link>
    </>
  );

  return (
    <section className="Newsroom-sec home-newsroom-sec HomeNewsroomSec" id="newsroom-sec">
      <div className="container_">
        <div className="newsroom-sec-heading">
          <h2 className="main-heading">Newsroom</h2>
        </div>
        <div className="newsroom-sec-inner">
          <div className="newsroom-left newsletter-left-for-desktop">
            <PinContent {...homeNewsroomData?.pin} />
          </div>

          <div className="newsroom-left newsletter-left-for-mobile">
            {isMobile ? (
              <Slider ref={sliderRef} {...settings} className="news-left-slider-for-mobile-devices news-letter-mobile-slider">
                {homeNewsroomData?.news?.map((item, idx) => (
                  <div key={idx}>
                    <PinContent {...item} />
                  </div>
                ))}
              </Slider>
            ) : (
              <PinContent {...homeNewsroomData?.pin} />
            )}
          </div>

          <div className="newsroom-right">
            <Slider ref={sliderRef} {...settings} className="newsroom-right-slide-slider">
              {groupedNews.map((group, groupIndex) => (
                <div key={groupIndex}>
                  {group.map((item: any, index) => (
                    <div key={item.id || `${groupIndex}-${index}`} className="newsroom-slides">
                      <div className="newsroom-slide-img">
                        {item.thumbnail && (
                          <img src={item.thumbnail} alt={`news-img-${groupIndex}-${index}`} />
                        )}
                      </div>
                      <div className="newsroom-right-content">
                        <div className="newsroom-right-content-inner">
                          <span>{item.date}</span>
                          <h6>{item.title}</h6>
                          <Link href={item.link || "#"} target="_blank" rel="noopener noreferrer">
                            Read more
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeNewsRoom;
