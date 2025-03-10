import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { SubHeader } from "@/services/types/settingsType";
import React from "react";

interface IPropsSubCategoryDropdownProps {
    selectedMobileSubCategory: SubHeader | null;
    mobileSubCategoryToggle: () => void;
}

const MobileSubCategoryDropdown = ({ selectedMobileSubCategory, mobileSubCategoryToggle }: IPropsSubCategoryDropdownProps) => {

    console.log(selectedMobileSubCategory, "------------selectedMobileCategory");

    return (
        <div className="MobileSubCategoryDropdown bg-white pt-2">
            <div className="container_">
                <div className="flex gap-4 items-center" onClick={() => mobileSubCategoryToggle()}>
                    <FontAwesomeIcon icon={faArrowLeft} color="var(--red-color)" />
                    <h6 className="text-[--red-color]">{selectedMobileSubCategory && selectedMobileSubCategory.name}</h6>
                </div>
                <img src={selectedMobileSubCategory ? selectedMobileSubCategory.thumbnail : ""} className="w-full shadow-[0px_10px_11px_-2px_#b8b8b8] mt-2 h-[110px] object-cover object-center" />
                <div className="mt-5 text-[14px] text-[#656565] mb-5" dangerouslySetInnerHTML={{ __html: selectedMobileSubCategory && selectedMobileSubCategory.description || "" }} />
                {/* <p className="mt-5 text-[14px] text-[#656565] mb-5">{selectedMobileSubCategory.description}</p> */}
                <div className="MobileSubCategoryGridSec flex flex-wrap justify-between gap-y-4">
                    <div className="SubCategoryCard w-[48%]">
                        <h2 className="text-[var(--red-color)] text-[18px] mb-3">Sub Category</h2>
                        <ul>
                            {selectedMobileSubCategory && selectedMobileSubCategory?.submenu1?.map((item) => {
                                return (
                                    <li className="flex items-center gap-[6px] mb-2" key={item.id}>
                                        <svg className="fill-[#656565] stroke-[#656565] w-[10px] h-[10px]" xmlns="http://www.w3.org/2000/svg" width="12" height="22.703" viewBox="0 0 12 22.703"><g id="noun-arrow-3134195" transform="translate(-23.523 0.067)"><path id="Path_1" data-name="Path 1" d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z" transform="translate(0 0)" fill="#fff"></path></g>
                                        </svg>
                                        <a href="#" className="text-[#656565]">{item.name}</a>
                                    </li>
                                )
                            })}
                            {/* <li className="flex items-center gap-[6px] mb-2">
                                <svg className="fill-[#656565] stroke-[#656565] w-[10px] h-[10px]" xmlns="http://www.w3.org/2000/svg" width="12" height="22.703" viewBox="0 0 12 22.703"><g id="noun-arrow-3134195" transform="translate(-23.523 0.067)"><path id="Path_1" data-name="Path 1" d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z" transform="translate(0 0)" fill="#fff"></path></g>
                                </svg>
                                <a href="#" className="text-[#656565]">Product Name</a>
                            </li>
                            <li className="flex items-center gap-[6px] mb-2">
                                <svg className="fill-[#656565] stroke-[#656565] w-[10px] h-[10px]" xmlns="http://www.w3.org/2000/svg" width="12" height="22.703" viewBox="0 0 12 22.703"><g id="noun-arrow-3134195" transform="translate(-23.523 0.067)"><path id="Path_1" data-name="Path 1" d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z" transform="translate(0 0)" fill="#fff"></path></g>
                                </svg>
                                <a href="#" className="text-[#656565]">Product Name</a>
                            </li>
                            <li className="flex items-center gap-[6px] mb-2">
                                <svg className="fill-[#656565] stroke-[#656565] w-[10px] h-[10px]" xmlns="http://www.w3.org/2000/svg" width="12" height="22.703" viewBox="0 0 12 22.703"><g id="noun-arrow-3134195" transform="translate(-23.523 0.067)"><path id="Path_1" data-name="Path 1" d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z" transform="translate(0 0)" fill="#fff"></path></g>
                                </svg>
                                <a href="#" className="text-[#656565]">Product Name</a>
                            </li>
                            <li className="flex items-center gap-[6px] mb-2">
                                <svg className="fill-[#656565] stroke-[#656565] w-[10px] h-[10px]" xmlns="http://www.w3.org/2000/svg" width="12" height="22.703" viewBox="0 0 12 22.703"><g id="noun-arrow-3134195" transform="translate(-23.523 0.067)"><path id="Path_1" data-name="Path 1" d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z" transform="translate(0 0)" fill="#fff"></path></g>
                                </svg>
                                <a href="#" className="text-[#656565]">Product Name</a>
                            </li> */}
                        </ul>
                    </div>
                    <div className="SubCategoryCard w-[48%]">
                        <h2 className="text-[var(--red-color)] text-[18px] mb-3">Sub Category</h2>
                        <ul>
                            {selectedMobileSubCategory && selectedMobileSubCategory?.submenu2?.map((item) => {
                                return (
                                    <li className="flex items-center gap-[6px] mb-2" key={item.id}>
                                        <svg className="fill-[#656565] stroke-[#656565] w-[10px] h-[10px]" xmlns="http://www.w3.org/2000/svg" width="12" height="22.703" viewBox="0 0 12 22.703"><g id="noun-arrow-3134195" transform="translate(-23.523 0.067)"><path id="Path_1" data-name="Path 1" d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z" transform="translate(0 0)" fill="#fff"></path></g>
                                        </svg>
                                        <a href="#" className="text-[#656565]">{item.name}</a>
                                    </li>
                                )
                            })}
                            {/* <li className="flex items-center gap-[6px] mb-5">
                                <svg className="fill-[#656565] stroke-[#656565] w-[10px] h-[10px]" xmlns="http://www.w3.org/2000/svg" width="12" height="22.703" viewBox="0 0 12 22.703"><g id="noun-arrow-3134195" transform="translate(-23.523 0.067)"><path id="Path_1" data-name="Path 1" d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z" transform="translate(0 0)" fill="#fff"></path></g>
                                </svg>
                                <a href="#" className="text-[#656565]">Product Name</a>
                            </li>
                            <li className="flex items-center gap-[6px] mb-5">
                                <svg className="fill-[#656565] stroke-[#656565] w-[10px] h-[10px]" xmlns="http://www.w3.org/2000/svg" width="12" height="22.703" viewBox="0 0 12 22.703"><g id="noun-arrow-3134195" transform="translate(-23.523 0.067)"><path id="Path_1" data-name="Path 1" d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z" transform="translate(0 0)" fill="#fff"></path></g>
                                </svg>
                                <a href="#" className="text-[#656565]">Product Name</a>
                            </li>
                            <li className="flex items-center gap-[6px] mb-5">
                                <svg className="fill-[#656565] stroke-[#656565] w-[10px] h-[10px]" xmlns="http://www.w3.org/2000/svg" width="12" height="22.703" viewBox="0 0 12 22.703"><g id="noun-arrow-3134195" transform="translate(-23.523 0.067)"><path id="Path_1" data-name="Path 1" d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z" transform="translate(0 0)" fill="#fff"></path></g>
                                </svg>
                                <a href="#" className="text-[#656565]">Product Name</a>
                            </li>
                            <li className="flex items-center gap-[6px] mb-5">
                                <svg className="fill-[#656565] stroke-[#656565] w-[10px] h-[10px]" xmlns="http://www.w3.org/2000/svg" width="12" height="22.703" viewBox="0 0 12 22.703"><g id="noun-arrow-3134195" transform="translate(-23.523 0.067)"><path id="Path_1" data-name="Path 1" d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z" transform="translate(0 0)" fill="#fff"></path></g>
                                </svg>
                                <a href="#" className="text-[#656565]">Product Name</a>
                            </li> */}
                        </ul>
                    </div>
                    <div className="SubCategoryCard w-[48%]">
                        <h2 className="text-[var(--red-color)] text-[18px] mb-3">Sub Category</h2>
                        <ul>
                            {selectedMobileSubCategory && selectedMobileSubCategory?.submenu3?.map((item) => {
                                return (
                                    <li className="flex items-center gap-[6px] mb-2" key={item.id}>
                                        <svg className="fill-[#656565] stroke-[#656565] w-[10px] h-[10px]" xmlns="http://www.w3.org/2000/svg" width="12" height="22.703" viewBox="0 0 12 22.703"><g id="noun-arrow-3134195" transform="translate(-23.523 0.067)"><path id="Path_1" data-name="Path 1" d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z" transform="translate(0 0)" fill="#fff"></path></g>
                                        </svg>
                                        <a href="#" className="text-[#656565]">{item.name}</a>
                                    </li>
                                )
                            })}
                            {/* <li className="flex items-center gap-[6px] mb-5">
                                <svg className="fill-[#656565] stroke-[#656565] w-[10px] h-[10px]" xmlns="http://www.w3.org/2000/svg" width="12" height="22.703" viewBox="0 0 12 22.703"><g id="noun-arrow-3134195" transform="translate(-23.523 0.067)"><path id="Path_1" data-name="Path 1" d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z" transform="translate(0 0)" fill="#fff"></path></g>
                                </svg>
                                <a href="#" className="text-[#656565]">Product Name</a>
                            </li>
                            <li className="flex items-center gap-[6px] mb-5">
                                <svg className="fill-[#656565] stroke-[#656565] w-[10px] h-[10px]" xmlns="http://www.w3.org/2000/svg" width="12" height="22.703" viewBox="0 0 12 22.703"><g id="noun-arrow-3134195" transform="translate(-23.523 0.067)"><path id="Path_1" data-name="Path 1" d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z" transform="translate(0 0)" fill="#fff"></path></g>
                                </svg>
                                <a href="#" className="text-[#656565]">Product Name</a>
                            </li>
                            <li className="flex items-center gap-[6px] mb-5">
                                <svg className="fill-[#656565] stroke-[#656565] w-[10px] h-[10px]" xmlns="http://www.w3.org/2000/svg" width="12" height="22.703" viewBox="0 0 12 22.703"><g id="noun-arrow-3134195" transform="translate(-23.523 0.067)"><path id="Path_1" data-name="Path 1" d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z" transform="translate(0 0)" fill="#fff"></path></g>
                                </svg>
                                <a href="#" className="text-[#656565]">Product Name</a>
                            </li>
                            <li className="flex items-center gap-[6px] mb-5">
                                <svg className="fill-[#656565] stroke-[#656565] w-[10px] h-[10px]" xmlns="http://www.w3.org/2000/svg" width="12" height="22.703" viewBox="0 0 12 22.703"><g id="noun-arrow-3134195" transform="translate(-23.523 0.067)"><path id="Path_1" data-name="Path 1" d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z" transform="translate(0 0)" fill="#fff"></path></g>
                                </svg>
                                <a href="#" className="text-[#656565]">Product Name</a>
                            </li> */}
                        </ul>
                    </div>
                    <div className="SubCategoryCard w-[48%]">
                        <h2 className="text-[var(--red-color)] text-[18px] mb-3">Sub Category</h2>
                        <ul>
                            {selectedMobileSubCategory && selectedMobileSubCategory?.submenu4?.map((item) => {
                                return (
                                    <li className="flex items-center gap-[6px] mb-2" key={item.id}>
                                        <svg className="fill-[#656565] stroke-[#656565] w-[10px] h-[10px]" xmlns="http://www.w3.org/2000/svg" width="12" height="22.703" viewBox="0 0 12 22.703"><g id="noun-arrow-3134195" transform="translate(-23.523 0.067)"><path id="Path_1" data-name="Path 1" d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z" transform="translate(0 0)" fill="#fff"></path></g>
                                        </svg>
                                        <a href="#" className="text-[#656565]">{item.name}</a>
                                    </li>
                                )
                            })}
                            {/* <li className="flex items-center gap-[6px] mb-5">
                                <svg className="fill-[#656565] stroke-[#656565] w-[10px] h-[10px]" xmlns="http://www.w3.org/2000/svg" width="12" height="22.703" viewBox="0 0 12 22.703"><g id="noun-arrow-3134195" transform="translate(-23.523 0.067)"><path id="Path_1" data-name="Path 1" d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z" transform="translate(0 0)" fill="#fff"></path></g>
                                </svg>
                                <a href="#" className="text-[#656565]">Product Name</a>
                            </li>
                            <li className="flex items-center gap-[6px] mb-5">
                                <svg className="fill-[#656565] stroke-[#656565] w-[10px] h-[10px]" xmlns="http://www.w3.org/2000/svg" width="12" height="22.703" viewBox="0 0 12 22.703"><g id="noun-arrow-3134195" transform="translate(-23.523 0.067)"><path id="Path_1" data-name="Path 1" d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z" transform="translate(0 0)" fill="#fff"></path></g>
                                </svg>
                                <a href="#" className="text-[#656565]">Product Name</a>
                            </li>
                            <li className="flex items-center gap-[6px] mb-5">
                                <svg className="fill-[#656565] stroke-[#656565] w-[10px] h-[10px]" xmlns="http://www.w3.org/2000/svg" width="12" height="22.703" viewBox="0 0 12 22.703"><g id="noun-arrow-3134195" transform="translate(-23.523 0.067)"><path id="Path_1" data-name="Path 1" d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z" transform="translate(0 0)" fill="#fff"></path></g>
                                </svg>
                                <a href="#" className="text-[#656565]">Product Name</a>
                            </li>
                            <li className="flex items-center gap-[6px] mb-5">
                                <svg className="fill-[#656565] stroke-[#656565] w-[10px] h-[10px]" xmlns="http://www.w3.org/2000/svg" width="12" height="22.703" viewBox="0 0 12 22.703"><g id="noun-arrow-3134195" transform="translate(-23.523 0.067)"><path id="Path_1" data-name="Path 1" d="M23.727,22.445a.644.644,0,0,0,.454.191.622.622,0,0,0,.454-.191l10.7-10.7a.638.638,0,0,0,0-.907L24.634.137a.642.642,0,1,0-.907.907L33.972,11.292,23.727,21.538a.64.64,0,0,0,0,.907Z" transform="translate(0 0)" fill="#fff"></path></g>
                                </svg>
                                <a href="#" className="text-[#656565]">Product Name</a>
                            </li> */}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MobileSubCategoryDropdown;