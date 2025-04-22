import { SubHeader } from "@/services/types/settingsType";
import React, { memo, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

interface IPropsSubCategory {
    subCategory?: SubHeader[];
    mobileSubCategoryToggle: (category: SubHeader) => void;
    toggleHeader: () => void;
    setShowMobileCategory: (item: boolean) => void;
    showMobileCategory: boolean;
    title?: string
}

// const MobileCategoryDropdown = ({ subCategory, mobileSubCategoryToggle, toggleHeader, setShowMobileCategory, showMobileCategory, title }: IPropsSubCategory) => {

//     // console.log(subCategory, showMobileCategory, "---------subCategory");

//     const router = useRouter();
//     const WEB_BASE_URL = process.env.NEXT_PUBLIC_WEB_BASE_URL;

//     return (

//         <div className="MobileCategoryDropdown bg-[#e3e3e5] pb-8">
//             <div className="container_">
//                 <div className="flex gap-4 items-center pt-4" onClick={() => setShowMobileCategory(!showMobileCategory)}>
//                     <FontAwesomeIcon icon={faArrowLeft} color="var(--red-color)" />
//                     <h6 className="text-[--red-color]">{title}</h6>
//                 </div>
//                 <div className="grid grid-cols-2 gap-x-8 gap-y-5 mt-8">
//                     {subCategory?.map((item) => {
//                         return (
//                             <div className="MobileCategoryCard" key={item.id}
//                                 onClick={(e) => {
//                                     if (item.clickable) {
//                                         if (item.link.startsWith("https")) {
//                                             // router.push(item.link)
//                                             return;
//                                         } else {
//                                             e.preventDefault();
//                                             router.push(`${WEB_BASE_URL}/${item.link}`);
//                                             toggleHeader();
//                                         }
//                                     } else {
//                                         e.preventDefault();
//                                         mobileSubCategoryToggle(item);
//                                     }
//                                 }}>
//                                 <Link href={item.clickable ? `/${item.link}` : "#"
//                                 } target={item.clickable && item.link.startsWith("https") ? "_blank" : "_self"}
//                                     rel={item.clickable && item.link.startsWith("https") ? "noopener noreferrer" : undefined}>
//                                     <img src={item.thumbnail} className="w-full shadow-[-2px_6px_7px_1px_#b8b8b8]" />
//                                     <p className="mt-3 text-[14px]">{item.name}</p>
//                                 </Link>
//                             </div>
//                         )
//                     })}
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default MobileCategoryDropdown;

const MobileCategoryDropdown = memo(({ 
    subCategory, 
    mobileSubCategoryToggle, 
    toggleHeader, 
    setShowMobileCategory, 
    showMobileCategory, 
    title 
  }: IPropsSubCategory) => {
    const router = useRouter();
    const WEB_BASE_URL = process.env.NEXT_PUBLIC_WEB_BASE_URL;
  
    const handleItemClick = useCallback((e: React.MouseEvent, item: SubHeader) => {
      if (item.clickable) {
        if (!item.link.startsWith("https")) {
          e.preventDefault();
          router.push(`${WEB_BASE_URL}/${item.link}`);
          toggleHeader();
        }
      } else {
        e.preventDefault();
        mobileSubCategoryToggle(item);
      }
    }, [router, WEB_BASE_URL, toggleHeader, mobileSubCategoryToggle]);
  
    const toggleCategoryVisibility = useCallback(() => {
      setShowMobileCategory(!showMobileCategory);
    }, [showMobileCategory, setShowMobileCategory]);
  
    return (
      <div className="MobileCategoryDropdown bg-[#e3e3e5] pb-8">
        <div className="container_">
          <button 
            className="flex gap-4 items-center pt-4 w-full text-left"
            onClick={toggleCategoryVisibility}
            aria-label={`Back to ${title}`}
          >
            <FontAwesomeIcon icon={faArrowLeft} color="var(--red-color)" />
            <h6 className="text-[--red-color]">{title}</h6>
          </button>
          
          <div className="grid grid-cols-2 gap-x-8 gap-y-5 mt-8">
            {subCategory?.map((item) => (
              <div 
                className="MobileCategoryCard" 
                key={item.id}
                onClick={(e) => handleItemClick(e, item)}
              >
                <Link 
                  href={item.clickable ? 
                    (item.link.startsWith("https") ? item.link : `/${item.link}`) : 
                    "#"
                  }
                  target={item.clickable && item.link.startsWith("https") ? "_blank" : "_self"}
                  rel={item.clickable && item.link.startsWith("https") ? "noopener noreferrer" : undefined}
                  passHref
                >
                  <div>
                    <img 
                      src={item.thumbnail} 
                      className="w-full shadow-[-2px_6px_7px_1px_#b8b8b8]" 
                      alt={item.name}
                      loading="lazy"
                    />
                    <p className="mt-3 text-[14px]">{item.name}</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  });
  
  MobileCategoryDropdown.displayName = 'MobileCategoryDropdown';
  export default MobileCategoryDropdown;