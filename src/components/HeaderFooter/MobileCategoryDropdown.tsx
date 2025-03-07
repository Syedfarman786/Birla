import { SubHeader } from "@/services/types/settingsType";
import React, { useState } from "react";
import MobileSubCategoryDropdown from "./MobileSubCategoryDropdown";

interface IPropsSubCategory {
    subCategory: SubHeader[];
    mobileSubCategoryToggle: (category: SubHeader) => void;
}

const MobileCategoryDropdown = ({ subCategory, mobileSubCategoryToggle }: IPropsSubCategory) => {

    return (

        <div className="MobileCategoryDropdown bg-[#e3e3e5] py-8">
            <div className="container_ grid grid-cols-2 gap-x-8 gap-y-5">
                {subCategory.map((item) => {
                    return (
                        <div className="MobileCategoryCard" key={item.id} onClick={(e) => {
                            e.preventDefault(); 
                            mobileSubCategoryToggle(item);
                        }}>
                            <img src={item.thumbnail} className="w-full shadow-[-2px_6px_7px_1px_#b8b8b8]" />
                            <p className="mt-3 text-[14px]">{item.name}</p>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default MobileCategoryDropdown;