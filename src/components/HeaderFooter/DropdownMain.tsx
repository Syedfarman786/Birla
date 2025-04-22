import { memo, useCallback, useState } from "react";
import Link from "next/link";
import { SubHeader } from "@/services/types/settingsType";
import { useRouter } from "next/navigation";

interface DropdownMainProps {
  subCategory: SubHeader[];
  subCategoryToggle: (category: SubHeader) => void;
}

// const DropdownMain = ({ subCategory, subCategoryToggle }: DropdownMainProps) => {
//   const router = useRouter();
//   const WEB_BASE_URL = process.env.NEXT_PUBLIC_WEB_BASE_URL;
//   // console.log(subCategory, "-----------------subCategory")
//   return (
//     <div className="dropdown-main-inner dekstop-dropdown-icon">
//       {subCategory.map((item: SubHeader, index: number) => {
//         // console.log(item.link, "---------------item links");
//         return (
//           <Link
//             href={
//               item.clickable
//                 ? item.link.startsWith("https")
//                   ? item.link
//                   : `${WEB_BASE_URL}/${item.link}`
//                 : "#"
//             }
//             target={item.clickable && item.link.startsWith("https") ? "_blank" : "_self"}
//             rel={item.clickable && item.link.startsWith("https") ? "noopener noreferrer" : undefined}
//             onClick={(e) => {
//               if (item.clickable) {
//                 if (item.link.startsWith("https")) {
//                   // router.push(item.link)
//                   return;
//                 } else {
//                   e.preventDefault();
//                   router.push(`${WEB_BASE_URL}/${item.link}`);
//                 }
//               } else {
//                 if (item.megamenu) {
//                   e.preventDefault();
//                   subCategoryToggle(item);
//                 }
//               }
//             }} key={index}>
//             <img src={item.thumbnail} alt={item.name} width={50} height={50} />
//             <p>{item.name}</p>
//           </Link>
//         )
//       })}
//     </div>
//   );
// };

// export default DropdownMain;

const DropdownMain = memo(({ subCategory, subCategoryToggle }: DropdownMainProps) => {
  const router = useRouter();
  const WEB_BASE_URL = process.env.NEXT_PUBLIC_WEB_BASE_URL;

  const handleLinkClick = useCallback((e: React.MouseEvent, item: SubHeader) => {
    if (!item.clickable) {
      if (item.megamenu) {
        e.preventDefault();
        subCategoryToggle(item);
      }
      return;
    }

    if (item.link.startsWith("https")) {
      return;
    }

    e.preventDefault();
    router.push(`${WEB_BASE_URL}/${item.link}`);
  }, [router, WEB_BASE_URL, subCategoryToggle]);

  return (
    <div className="dropdown-main-inner dekstop-dropdown-icon">
      {subCategory.map((item: SubHeader) => (
        <Link
          href={item.clickable 
            ? item.link.startsWith("https") 
              ? item.link 
              : `${WEB_BASE_URL}/${item.link}`
            : "#"
          }
          target={item.clickable && item.link.startsWith("https") ? "_blank" : "_self"}
          rel={item.clickable && item.link.startsWith("https") ? "noopener noreferrer" : undefined}
          onClick={(e) => handleLinkClick(e, item)}
          key={item.id || item.name} // Better to use item.id if available
          className="dropdown-item-link"
        >
          <img 
            src={item.thumbnail} 
            alt={item.name} 
            width={50} 
            height={50} 
            loading="lazy"
            className="dropdown-item-img"
          />
          <p className="dropdown-item-text">{item.name}</p>
        </Link>
      ))}
    </div>
  );
});

DropdownMain.displayName = 'DropdownMain';
export default DropdownMain;