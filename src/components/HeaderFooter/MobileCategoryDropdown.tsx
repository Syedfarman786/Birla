import { SubHeader } from "@/services/types/settingsType";
import React, { useState } from "react";
import MobileSubCategoryDropdown from "./MobileSubCategoryDropdown";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface IPropsSubCategory {
    subCategory: SubHeader[];
    mobileSubCategoryToggle: (category: SubHeader) => void;
    toggleHeader: () => void
}

const MobileCategoryDropdown = ({ subCategory, mobileSubCategoryToggle, toggleHeader }: IPropsSubCategory) => {

    const router = useRouter();

    return (

        <div className="MobileCategoryDropdown bg-[#e3e3e5] py-8">
            <div className="container_ grid grid-cols-2 gap-x-8 gap-y-5">
                {subCategory.map((item) => {
                    return (
                        <div className="MobileCategoryCard" key={item.id}
                            onClick={(e) => {
                                if (item.clickable) {
                                    if (item.link.startsWith("https")) {
                                        router.push(item.link)
                                    } else {
                                        e.preventDefault();
                                        router.push(`http://localhost:3000/${item.link}`);
                                        toggleHeader();
                                    }
                                } else {
                                    e.preventDefault();
                                    mobileSubCategoryToggle(item);
                                }
                            }}>
                            <Link href={item.clickable ? `/${item.link}` : "#"}>
                                <img src={item.thumbnail} className="w-full shadow-[-2px_6px_7px_1px_#b8b8b8]" />
                                <p className="mt-3 text-[14px]">{item.name}</p>
                            </Link>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default MobileCategoryDropdown;