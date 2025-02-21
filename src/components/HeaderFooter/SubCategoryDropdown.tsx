import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { SubHeader } from "@/services/types/settingsType";

// interface CategoryData {
//     subCategory: string;
//     subCategoryList: string[];
// }

interface SubCategoryDropdownProps {
    categoryData: SubHeader;
    subCategoryToggle: () => void;
}

const SubCategoryDropdown: React.FC<SubCategoryDropdownProps> = ({ categoryData, subCategoryToggle }) => {
    // console.log(categoryData.submenuList.flat().map((item) => console.log(item)), "-----------categoryData");
    return (
        <div className="dropdown-main-inner-sub dekstop-dropdown-icon">
            <div className="construction-chemical">
                <div className="back-button" onClick={() => subCategoryToggle()}>
                    <FontAwesomeIcon icon={faArrowLeft} />
                </div>
                <div>
                    {categoryData?.link && (
                        <>
                            <Link href={categoryData.link}>
                                <img src={categoryData.thumbnail} alt={categoryData.name} />
                                <h5>{categoryData.name}</h5>
                                <p dangerouslySetInnerHTML={{ __html: categoryData.description }} className="left-descrip"/>
                            </Link>
                        </>
                    )}
                </div>
            </div>
            {/* <div className="sub-category-link">
                <ul>
                    {categoryData.submenu1.length > 0 && (
                        categoryData.submenu1.map((subItem, subIndex) => {
                            console.log(subItem.name, "--------sunItem")
                            return (
                                <li key={subIndex}>
                                    {subItem.link ? (
                                        <Link href={subItem.link}>{subItem.name}</Link>
                                    ) : (
                                        <span>{subItem.name}</span>
                                    )}
                                </li>
                            )
                        })
                    )}
                </ul>
            </div> */}
            <div className="data">
                {categoryData.submenu1.length > 0 && (
                    // categoryData.submenu1.map((item, index) => (
                    <div>
                        <Link href="#">
                            <h4>Sub Category</h4>
                        </Link>
                        <div className="sub-category-link">
                            <ul>
                                {categoryData.submenu1.map(
                                    (subItem, subIndex) => (
                                        <li key={subIndex}>
                                            <Link href="#">{subItem.name}</Link>
                                        </li>
                                    )
                                )}
                            </ul>
                        </div>
                    </div>
                    // ))
                )}

                {categoryData.submenu2.length > 0 && (
                    // categoryData.submenu1.map((item, index) => (
                    <div>
                        <Link href="#">
                            <h4>Sub Category</h4>
                        </Link>
                        <div className="sub-category-link">
                            <ul>
                                {categoryData.submenu2.map(
                                    (subItem, subIndex) => (
                                        <li key={subIndex}>
                                            <Link href="#">{subItem.name}</Link>
                                        </li>
                                    )
                                )}
                            </ul>
                        </div>
                    </div>
                    // ))
                )}

                {categoryData.submenu3.length > 0 && (
                    // categoryData.submenu1.map((item, index) => (
                    <div>
                        <Link href="#">
                            <h4>Sub Category</h4>
                        </Link>
                        <div className="sub-category-link">
                            <ul>
                                {categoryData.submenu3.map(
                                    (subItem, subIndex) => (
                                        <li key={subIndex}>
                                            <Link href="#">{subItem.name}</Link>
                                        </li>
                                    )
                                )}
                            </ul>
                        </div>
                    </div>
                    // ))
                )}

                {categoryData.submenu4.length > 0 && (
                    // categoryData.submenu1.map((item, index) => (
                    <div>
                        <Link href="#">
                            <h4>Sub Category</h4>
                        </Link>
                        <div className="sub-category-link">
                            <ul>
                                {categoryData.submenu4.map(
                                    (subItem, subIndex) => (
                                        <li key={subIndex}>
                                            <Link href="#">{subItem.name}</Link>
                                        </li>
                                    )
                                )}
                            </ul>
                        </div>
                    </div>
                    // ))
                )}
            </div>
        </div>
    );
};

export default SubCategoryDropdown;