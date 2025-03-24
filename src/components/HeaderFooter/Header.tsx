"use client";
import { usePathname, useRouter } from "next/navigation";
import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { HeaderSection, SubHeader } from "@/services/types/settingsType";
import DropdownMain from "./DropdownMain";
import SubCategoryDropdown from "./SubCategoryDropdown";
import MobileCategoryDropdown from "./MobileCategoryDropdown";
import MobileSubCategoryDropdown from "./MobileSubCategoryDropdown";

interface IPropsHeader {
  websiteLogo?: string,
  websiteLogo2?: string,
  header?: HeaderSection[]
}

const Header = ({ websiteLogo, websiteLogo2, header }: IPropsHeader) => {
  const [showHeader, setShowHeader] = useState<boolean>(false);
  const [isSticky, setIsSticky] = useState<boolean>(false);
  const [showSubCategory, setShowSubCategory] = useState<boolean>(false);
  const [showMobielSubCategory, setShowMobileSubCategory] = useState<boolean>(false);
  const [showMobileCategory, setShowMobileCategory] = useState(false);
  const [activeCategory, setActiveCategory] = useState("");

  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleHeader = () => {
    setShowHeader(!showHeader);
    setShowMobileCategory(false);
  };

  // const subCategoryToggle = () => {
  //   setShowSubCategory((prev) => !prev);
  // };

  const [selectedSubCategory, setSelectedSubCategory] = useState<SubHeader | null>(null);
  const [selectedMobileSubCategory, setSelectedMobileSubCategory] = useState<SubHeader | null>(null);

  const subCategoryToggle = (category?: SubHeader) => {
    // console.log(category, "---------category")
    if (category) {
      setSelectedSubCategory(category); // Set selected category data
      setShowSubCategory(true);
    } else {
      setShowSubCategory(false);
      setSelectedSubCategory(null);
    }
  };

  const mobileSubCategoryToggle = (category?: SubHeader) => {
    // console.log(category, "---------category")
    if (category) {
      setSelectedMobileSubCategory(category); // Set selected category data
      setShowMobileSubCategory(true);
    } else {
      setShowMobileSubCategory(false);
      setSelectedMobileSubCategory(null);
    }
  };

  const handleCategoryClick = (menuName: any) => {
    if (menuName === "Products" || menuName === "Resources") {
      setShowMobileCategory(true);
      setActiveCategory(menuName); // Track which category is selected
    } else {
      setShowMobileCategory(false);
      setActiveCategory("");
      toggleHeader();
    }
  };


  const dropDownData = [
    { id: 1, title: "Roofing Solutions", imagePath: "/img/dropdown1.png" },
    { id: 2, title: "Walling Solutions", imagePath: "/img/dropdown2.png" },
    { id: 3, title: "Pipes & Fittings", imagePath: "/img/dropdown3.png" },
    { id: 4, title: "Wall Solution / Putty", imagePath: "/img/dropdown4.png" },
    { id: 5, title: "Construction Chemicals", imagePath: "/img/dropdown5.png" },
    { id: 6, title: "Flooring", imagePath: "/img/dropdown6.png" },
  ];

  const categoryData = [
    {
      id: 1,
      subCategory: "Sub category one",
      subCategoryList: [
        "DSTA 615 and DSTAW 620",
        "PUA 5000",
        "Cementitious Tile Grout",
        "Stain-free Epoxy Tile Grout",
      ],
    },
    {
      id: 2,
      subCategory: "Sub category three",
      subCategoryList: [
        "Block Jointing Mortar",
        "Ready Mix Plaster",
        "Interior Acrylic Distemper",
        "Red Oxide Primer Solvent Thinnable",
        "Exterior Smooth Finish Emulsion",
        "Interior Smooth Finish Emulsion",
        "Exterior Water Thinnable Acrylic Cement Primer",
        "Interior Water Thinnable Acrylic Cement Primer",
        "Universal Stainer",
      ],
    },
    {
      id: 3,
      subCategory: "Sub category two",
      subCategoryList: [
        "DSTA 615 and DSTAW 620",
        "PUA 5000",
        "Cementitious Tile Grout",
        "Stain-free Epoxy Tile Grout",
      ],
    },
    {
      id: 4,
      subCategory: "Sub category four",
      subCategoryList: [
        "DSTA 615 and DSTAW 620",
        "PUA 5000",
        "Cementitious Tile Grout",
        "Stain-free Epoxy Tile Grout",
      ],
    },
    {
      id: 5,
      subCategory: "Sub category five",
      subCategoryList: [
        "DSTA 615 and DSTAW 620",
        "PUA 5000",
        "Cementitious Tile Grout",
        "Stain-free Epoxy Tile Grout",
      ],
    },
  ];

  return (
    <header id="stickyHeader" className={`${isSticky ? "stickyHead" : ""} shadow-lg`}>
      <div className="container_">
        <div className="header_inner header-inner-for-desktop">
          <div className="show-dekstop-dropdown-main">
            <div className="show-dekstop-dropdown">
              <div className="header-logo-section">
                <Link href="/" className="header_logo">
                  <img
                    src={websiteLogo ? websiteLogo : "/img/home-logo-left.png"}
                    alt="Home Logo Left"
                    width={100}
                    height={50}
                  />
                </Link>
                <Link
                  href="/"
                  className="header-right-logo header-logo-for-mobile"
                >
                  <img
                    src={websiteLogo ? websiteLogo : "/img/home-logo-left.png"}
                    alt="Home Logo Right"
                    width={100}
                    height={50}
                  />
                </Link>
              </div>
              {/* 
              <nav className="header_nav ml-auto">
                <ul>
                  <li>
                    <Link className={`${pathname === '/about-us' ? "!text-[--red-color]" : 'text-black'}`} href="/about-us">About us</Link>
                  </li>
                  <li className="for-dropdown-hover">
                    <Link className={`${pathname === '/products-services' ? "!text-[--red-color]" : 'text-black'}`} href="#">Products & Services</Link>
                    <div
                      className={`dropdown-main ${showSubCategory
                        ? "sub-dropdown"
                        : "dropdown-for-desktop"
                        }`}
                    >
                      {showSubCategory ? (
                        <>
                          <div className="dropdown-main-inner-sub dekstop-dropdown-icon">
                            <div className="construction-chemical">
                              <div
                                className="back-button"
                                onClick={subCategoryToggle}
                              >
                                <FontAwesomeIcon icon={faArrowLeft} />
                              </div>
                              <Link href="#">
                                <img src="/img/dropdown1.png" alt="" />
                                <h5>Construction Chemicals</h5>
                                <p>
                                  Lorem Ipsum is simply dummy text of the printing
                                  and typesetting industry. Lorem Ipsum has been
                                  the industry's standard dummy text ever since
                                  the 1500s.
                                </p>
                                <p>
                                  When an unknown printer took a galley of type
                                  and scrambled it to make a type specimen book.
                                  It has survived not only five centuries.
                                </p>
                              </Link>
                            </div>
                            <div className="data">
                              {categoryData.map((item, index) => (
                                <div key={index}>
                                  <Link href="#">
                                    <h4>{item.subCategory}</h4>
                                  </Link>
                                  <div className="sub-category-link">
                                    <ul>
                                      {item.subCategoryList.map(
                                        (subItem, subIndex) => (
                                          <li key={subIndex}>
                                            <Link href="#">{subItem}</Link>
                                          </li>
                                        )
                                      )}
                                    </ul>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                          <SubCategoryDropdown />
                        </>
                      ) : (
                        <div className="dropdown-main-inner dekstop-dropdown-icon">
                          {dropDownData.map((item, index) => {
                            return (
                              <Link
                                href="#"
                                onClick={subCategoryToggle}
                                key={index}
                              >
                                <img
                                  src={item.imagePath}
                                  alt={item.title}
                                  width={50}
                                  height={50}
                                />
                                <p>{item.title}</p>
                              </Link>
                            );
                          })}
                        </div>
                        <DropdownMain />
                      )}
                    </div>
                  </li>
                  <li>
                    <Link className={`${pathname === '/investor' ? "!text-[--red-color]" : 'text-black'}`} href="/investor">Investors</Link>
                  </li>
                  <li>
                    <Link className={`${pathname === '/resources' ? "!text-[--red-color]" : 'text-black'}`} href="#">Resources</Link>
                  </li>
                  <li>
                    <Link className={`${pathname === '/careers' ? "!text-[--red-color]" : 'text-black'}`} href="#newsroom-sec">Careers</Link>
                  </li>
                </ul>
              </nav> */}

              <nav className="header_nav ml-auto">
                <ul>
                  {header?.map((menu) => {
                    // console.log(menu, "---------menu")
                    return (
                      <li key={menu.id} className={menu.children ? "for-dropdown-hover" : ""}>
                        <Link
                          className={`${pathname === `/${menu.link}` ? "!text-[--red-color]" : "text-black text-xl"}`}
                          href={menu.clickable ? `/${menu.link}` : "#"}
                        >
                          {menu.name}
                        </Link>

                        {/* Dropdown Section */}
                        {menu.children && (
                          <div
                            className={`dropdown-main ${showSubCategory ? "sub-dropdown" : "dropdown-for-desktop"} shadow-[rgba(0,0,0,0.24)_0px_3px_8px]`}
                          >
                            {showSubCategory && selectedSubCategory ? <SubCategoryDropdown categoryData={selectedSubCategory} subCategoryToggle={subCategoryToggle} /> : <DropdownMain subCategory={menu.children} subCategoryToggle={subCategoryToggle} />}
                          </div>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </nav>

            </div>
          </div>

          <Link href="https://www.ckbirlagroup.com/" target="_blank" className="header-right-logo header-logo-for-desktop">
            <img
              src={websiteLogo2 ? websiteLogo2 : "/img/home-logo-left-2.png"}
              alt="Home Logo Right"
              width={100}
              height={50}
            />
          </Link>
        </div>

        {/* Mobile Header */}
        <div className="header_inner header-inner-for-mobile">
          <div className="header-logo-section">
            <Link href="/" className="header_logo" onClick={() => setShowHeader(false)}>
              <img
                src="/img/home-logo-left.png"
                alt="Home Logo Left"
                width={50}
                height={50}
              />
            </Link>
            <div className="bg-gray-300 w-[2px] h-[40px]" />
            <Link href="https://www.ckbirlagroup.com/" target="_blank" className="header_logo" onClick={() => setShowHeader(false)}>
              <img
                src="/img/home-logo-right.png"
                alt="Home Logo Left"
                width={50}
                height={50}
              />
            </Link>
          </div>
          <nav className={`header_nav ${showHeader ? "show" : ""}`}>
            {/* {showMobielSubCategory ? <MobileSubCategoryDropdown selectedMobileSubCategory={selectedMobileSubCategory} mobileSubCategoryToggle={mobileSubCategoryToggle} /> :
              <ul>
                {header?.map((menu) => {
                  return (
                    <li key={menu.id}>
                      <Link href={menu.clickable ? `/${menu.link}` : ""} onClick={() => {
                        if (menu.name === "Products") {
                          setShowMobileCategory(!showMobileCategory);
                        } else {
                          toggleHeader();
                        }
                      }}>{menu.name}</Link>

                      {menu.name === "Products" && showMobileCategory && (
                        <div className="mobile-category-dropdown">
                          <MobileCategoryDropdown subCategory={menu.children} mobileSubCategoryToggle={mobileSubCategoryToggle} toggleHeader={toggleHeader} />
                        </div>
                      )}
                    </li>
                  )
                })}
              </ul>
            } */}

            {/* {showMobielSubCategory ? (
              <MobileSubCategoryDropdown
                selectedMobileSubCategory={selectedMobileSubCategory}
                mobileSubCategoryToggle={mobileSubCategoryToggle}
              />
            ) : (
              <>
                {showMobileCategory && header?.some((menu) => menu.children?.length > 0) ? (
                  <div className="mobile-category-dropdown">
                    <MobileCategoryDropdown
                      subCategory={header.find((menu) => menu.children)?.children}
                      mobileSubCategoryToggle={mobileSubCategoryToggle}
                      toggleHeader={toggleHeader}
                      setShowMobileCategory={setShowMobileCategory}
                      showMobileCategory={showMobileCategory}
                    />
                  </div>
                ) : (
                  <ul>
                    {header?.map((menu) => (
                      <li key={menu.id}>
                        <Link
                          href={menu.clickable ? `/${menu.link}` : ""}
                          onClick={() => handleCategoryClick(menu.name)}
                        >
                          {menu.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )} */}

            {showMobielSubCategory ? (
              <MobileSubCategoryDropdown
                selectedMobileSubCategory={selectedMobileSubCategory}
                mobileSubCategoryToggle={mobileSubCategoryToggle}
              />
            ) : (
              <>
                {showMobileCategory && header?.some((menu) => menu.children?.length > 0) ? (
                  <div className="mobile-category-dropdown">
                    <MobileCategoryDropdown
                      subCategory={header.find((menu) => menu.name === activeCategory)?.children}
                      mobileSubCategoryToggle={mobileSubCategoryToggle}
                      toggleHeader={toggleHeader}
                      setShowMobileCategory={setShowMobileCategory}
                      showMobileCategory={showMobileCategory}
                      title={header.find((menu) => menu.name === activeCategory)?.name}
                    />
                  </div>
                ) : (
                  <ul>
                    {header?.map((menu) => (
                      <li key={menu.id}>
                        <Link
                          href={menu.clickable ? `/${menu.link}` : ""}
                          onClick={() => handleCategoryClick(menu.name)}
                        >
                          {menu.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}

          </nav>
          <div
            className={`ham ${showHeader ? "open" : ""}`}
            onClick={toggleHeader}
          >
            <div className="ham1"></div>
            <div className="ham2"></div>
            <div className="ham3"></div>
          </div>
        </div>
      </div>
    </header >
  );
};

export default Header;
