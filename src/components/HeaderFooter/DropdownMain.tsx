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

const DropdownMain: React.FC<DropdownMainProps> = ({ subCategory, subCategoryToggle }) => {
  const router = useRouter();
  console.log(subCategory, "-----------------subCategory")
  return (
    <div className="dropdown-main-inner dekstop-dropdown-icon">
      {subCategory.map((item: SubHeader, index: number) => {
        console.log(item.link, "---------------item links");
        return (
          <Link href={item.clickable ? `/${item.link}` : "#"} onClick={(e) => {
            if (item.clickable) {
              e.preventDefault();
              router.push(`http://localhost:3000/${item.link}`);
            } else {
              e.preventDefault();  // Prevent default link behavior
              subCategoryToggle(item);  // Pass the clicked item data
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