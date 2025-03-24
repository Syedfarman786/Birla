import { useState } from "react";
import Link from "next/link";
import { SubHeader } from "@/services/types/settingsType";
import { useRouter } from "next/navigation";

interface DropdownItem {
  imagePath: string;
  title: string;
}

interface DropdownMainProps {
  subCategory: SubHeader[];
  subCategoryToggle: (category: SubHeader) => void;
}

const DropdownMain = ({ subCategory, subCategoryToggle }: DropdownMainProps) => {
  const router = useRouter();
  const WEB_BASE_URL = process.env.NEXT_PUBLIC_WEB_BASE_URL;
  // console.log(subCategory, "-----------------subCategory")
  return (
    <div className="dropdown-main-inner dekstop-dropdown-icon">
      {subCategory.map((item: SubHeader, index: number) => {
        // console.log(item.link, "---------------item links");
        return (
          <Link
            href={
              item.clickable
                ? item.link.startsWith("https")
                  ? item.link
                  : `${WEB_BASE_URL}/${item.link}`
                : "#"
            }
            target={item.clickable && item.link.startsWith("https") ? "_blank" : "_self"}
            rel={item.clickable && item.link.startsWith("https") ? "noopener noreferrer" : undefined}
            onClick={(e) => {
              if (item.clickable) {
                if (item.link.startsWith("https")) {
                  // router.push(item.link)
                  return;
                } else {
                  e.preventDefault();
                  router.push(`${WEB_BASE_URL}/${item.link}`);
                }
              } else {
                if (item.megamenu) {
                  e.preventDefault();
                  subCategoryToggle(item);
                }
              }
            }} key={index}>
            <img src={item.thumbnail} alt={item.name} width={50} height={50} />
            <p>{item.name}</p>
          </Link>
        )
      })}
    </div>
  );
};

export default DropdownMain;