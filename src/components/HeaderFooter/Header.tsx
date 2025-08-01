"use client";
import { usePathname } from "next/navigation";
import React, { useState, useEffect, useMemo, memo, useCallback } from "react";
import Link from "next/link";
import { HeaderSection, SubHeader } from "@/services/types/settingsType";
import DropdownMain from "./DropdownMain";
import SubCategoryDropdown from "./SubCategoryDropdown";
import MobileCategoryDropdown from "./MobileCategoryDropdown";
import MobileSubCategoryDropdown from "./MobileSubCategoryDropdown";

interface IPropsHeader {
  websiteLogo?: string;
  websiteLogo2?: string;
  header?: HeaderSection[];
}

// const Header = ({ websiteLogo, websiteLogo2, header }: IPropsHeader) => {
//   const [showHeader, setShowHeader] = useState<boolean>(false);
//   const [isSticky, setIsSticky] = useState<boolean>(false);
//   const [showSubCategory, setShowSubCategory] = useState<boolean>(false);
//   const [showMobielSubCategory, setShowMobileSubCategory] = useState<boolean>(false);
//   const [showMobileCategory, setShowMobileCategory] = useState(false);
//   const [activeCategory, setActiveCategory] = useState("");

//   const pathname = usePathname()

//   useEffect(() => {
//     const handleScroll = () => {
//       if (window.scrollY > 100) {
//         setIsSticky(true);
//       } else {
//         setIsSticky(false);
//       }
//     };

//     window.addEventListener("scroll", handleScroll);

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, []);

//   const toggleHeader = () => {
//     setShowHeader(!showHeader);
//     setShowMobileCategory(false);
//   };

//   const [selectedSubCategory, setSelectedSubCategory] = useState<SubHeader | null>(null);
//   const [selectedMobileSubCategory, setSelectedMobileSubCategory] = useState<SubHeader | null>(null);

//   const subCategoryToggle = (category?: SubHeader) => {
//     if (category) {
//       setSelectedSubCategory(category); // Set selected category data
//       setShowSubCategory(true);
//     } else {
//       setShowSubCategory(false);
//       setSelectedSubCategory(null);
//     }
//   };

//   const mobileSubCategoryToggle = (category?: SubHeader) => {
//     if (category) {
//       setSelectedMobileSubCategory(category); // Set selected category data
//       setShowMobileSubCategory(true);
//     } else {
//       setShowMobileSubCategory(false);
//       setSelectedMobileSubCategory(null);
//     }
//   };

//   const handleCategoryClick = (menuName: any) => {
//     if (menuName === "Products" || menuName === "Resources") {
//       setShowMobileCategory(true);
//       setActiveCategory(menuName); // Track which category is selected
//     } else {
//       setShowMobileCategory(false);
//       setActiveCategory("");
//       toggleHeader();
//     }
//   };

//   return (
//     <header id="stickyHeader" className={`${isSticky ? "stickyHead" : ""} shadow-lg`}>
//       <div className="container_">
//         <div className="header_inner header-inner-for-desktop">
//           <div className="show-dekstop-dropdown-main">
//             <div className="show-dekstop-dropdown">
//               <div className="header-logo-section">
//                 <Link href="/" className="header_logo">
//                   <img
//                     src={websiteLogo ? websiteLogo : "/img/home-logo-left.png"}
//                     alt="Home Logo Left"
//                     width={100}
//                     height={50}
//                   />
//                 </Link>
//                 <Link
//                   href="/"
//                   className="header-right-logo header-logo-for-mobile"
//                 >
//                   <img
//                     src={websiteLogo ? websiteLogo : "/img/home-logo-left.png"}
//                     alt="Home Logo Right"
//                     width={100}
//                     height={50}
//                   />
//                 </Link>
//               </div>
//               <nav className="header_nav ml-auto">
//                 <ul>
//                   {header?.map((menu) => {
//                     return (
//                       <li key={menu.id} className={menu.children ? "for-dropdown-hover" : ""}>
//                         <Link
//                           className={`${pathname === `/${menu.link}` ? "!text-[--red-color]" : "text-black text-xl"}`}
//                           href={menu.clickable ? `/${menu.link}` : "#"}
//                         >
//                           {menu.name}
//                         </Link>

//                         {menu.children && (
//                           <div
//                             className={`dropdown-main ${showSubCategory ? "sub-dropdown" : "dropdown-for-desktop"} shadow-[rgba(0,0,0,0.24)_0px_3px_8px]`}
//                           >
//                             {showSubCategory && selectedSubCategory ? <SubCategoryDropdown categoryData={selectedSubCategory} subCategoryToggle={subCategoryToggle} /> : <DropdownMain subCategory={menu.children} subCategoryToggle={subCategoryToggle} />}
//                           </div>
//                         )}
//                       </li>
//                     )
//                   })}
//                 </ul>
//               </nav>

//             </div>
//           </div>

//           <Link href="https://www.ckbirlagroup.com/" target="_blank" className="header-right-logo header-logo-for-desktop">
//             <img
//               src={websiteLogo2 ? websiteLogo2 : "/img/home-logo-left-2.png"}
//               alt="Home Logo Right"
//               width={100}
//               height={50}
//             />
//           </Link>
//         </div>

//         <div className="header_inner header-inner-for-mobile">
//           <div className="header-logo-section">
//             <Link href="/" className="header_logo" onClick={() => setShowHeader(false)}>
//               <img
//                 src="/img/home-logo-left.png"
//                 alt="Home Logo Left"
//                 width={50}
//                 height={50}
//               />
//             </Link>
//             <div className="bg-gray-300 w-[2px] h-[40px]" />
//             <Link href="https://www.ckbirlagroup.com/" target="_blank" className="header_logo" onClick={() => setShowHeader(false)}>
//               <img
//                 src="/img/home-logo-right.png"
//                 alt="Home Logo Left"
//                 width={50}
//                 height={50}
//               />
//             </Link>
//           </div>
//           <nav className={`header_nav ${showHeader ? "show" : ""}`}>
//             {showMobielSubCategory ? (
//               <MobileSubCategoryDropdown
//                 selectedMobileSubCategory={selectedMobileSubCategory}
//                 mobileSubCategoryToggle={mobileSubCategoryToggle}
//               />
//             ) : (
//               <>
//                 {showMobileCategory && header?.some((menu) => menu.children?.length > 0) ? (
//                   <div className="mobile-category-dropdown">
//                     <MobileCategoryDropdown
//                       subCategory={header.find((menu) => menu.name === activeCategory)?.children}
//                       mobileSubCategoryToggle={mobileSubCategoryToggle}
//                       toggleHeader={toggleHeader}
//                       setShowMobileCategory={setShowMobileCategory}
//                       showMobileCategory={showMobileCategory}
//                       title={header.find((menu) => menu.name === activeCategory)?.name}
//                     />
//                   </div>
//                 ) : (
//                   <ul>
//                     {header?.map((menu) => (
//                       <li key={menu.id}>
//                         <Link
//                           href={menu.clickable ? `/${menu.link}` : ""}
//                           onClick={() => handleCategoryClick(menu.name)}
//                         >
//                           {menu.name}
//                         </Link>
//                       </li>
//                     ))}
//                   </ul>
//                 )}
//               </>
//             )}

//           </nav>
//           <div
//             className={`ham ${showHeader ? "open" : ""}`}
//             onClick={toggleHeader}
//           >
//             <div className="ham1"></div>
//             <div className="ham2"></div>
//             <div className="ham3"></div>
//           </div>
//         </div>
//       </div>
//     </header >
//   );
// };

// export default Header;

const Header = memo(({ websiteLogo, websiteLogo2, header }: IPropsHeader) => {
  const [state, setState] = useState({
    showHeader: false,
    showSubCategory: false,
    showMobielSubCategory: false,
    showMobileCategory: false,
    activeCategory: "",
    selectedSubCategory: null as SubHeader | null,
    selectedMobileSubCategory: null as SubHeader | null,
  });
  const [isSticky, setIsSticky] = useState(false);

  const pathname = usePathname();

  // Memoized scroll handler
  // const handleScroll = useCallback(() => {
  //   setState((prev) => ({
  //     ...prev,
  //     isSticky: window.scrollY > 100,
  //   }));
  // }, []);

  // useEffect(() => {
  //   window.addEventListener("scroll", handleScroll);
  //   return () => window.removeEventListener("scroll", handleScroll);
  // }, [handleScroll]);

  // State updaters
  const toggleHeader = useCallback(() => {
    setState((prev) => ({
      ...prev,
      showHeader: !prev.showHeader,
      showMobileCategory: false,
    }));
  }, []);

  const subCategoryToggle = useCallback((category?: SubHeader) => {
    setState((prev) => ({
      ...prev,
      showSubCategory: !!category,
      selectedSubCategory: category || null,
    }));
  }, []);

  const mobileSubCategoryToggle = useCallback((category?: SubHeader) => {
    setState((prev) => ({
      ...prev,
      showMobielSubCategory: !!category,
      selectedMobileSubCategory: category || null,
    }));
  }, []);

  const handleCategoryClick = useCallback((menuName: string) => {
    setState((prev) => {
      const isProductsOrResources =
        menuName === "Products" || menuName === "Resources";
      return {
        ...prev,
        showMobileCategory: isProductsOrResources,
        activeCategory: isProductsOrResources ? menuName : "",
        showHeader: !isProductsOrResources ? !prev.showHeader : prev.showHeader,
      };
    });
  }, []);

  // Memoized logo components
  const Logo = memo(
    ({
      src,
      alt,
      className = "",
      width = 100,
      height = 50,
    }: {
      src: string;
      alt: string;
      className?: string;
      width?: number;
      height?: number;
    }) => (
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        loading="lazy"
      />
    )
  );

  // Derived values
  const activeMenuData = header?.find(
    (menu) => menu.name === state.activeCategory
  );
  const hasChildren = header?.some((menu) => menu.children?.length > 0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsSticky(scrollTop > 100); // Add sticky class when scroll > 0
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      id="stickyHeader"
      className={`${isSticky ? "stickyHead" : ""} shadow-lg`}
    >
      <div className="container_">
        {/* Desktop Header */}
        <div className="header_inner header-inner-for-desktop">
          <div className="show-dekstop-dropdown-main">
            <div className="show-dekstop-dropdown">
              <div className="header-logo-section">
                <Link href="/" className="header_logo" aria-label="Home">
                  <Logo
                    src={websiteLogo || "/img/home-logo-left.png"}
                    alt="Home Logo Left"
                  />
                </Link>
                <Link
                  href="/"
                  className="header-right-logo header-logo-for-mobile"
                  aria-label="Home"
                >
                  <Logo
                    src={websiteLogo || "/img/home-logo-left.png"}
                    alt="Home Logo Right"
                  />
                </Link>
              </div>

              <nav className="header_nav ml-auto" aria-label="Main navigation">
                <ul>
                  {header?.map((menu) => (
                    <li
                      key={menu.id}
                      className={menu.children ? "for-dropdown-hover" : ""}
                    >
                      <Link
                        className={`${
                          pathname === `/${menu.link}`
                            ? "!text-[--red-color]"
                            : "text-black text-xl"
                        }`}
                        href={menu.clickable ? `/${menu.link}` : "#"}
                        aria-current={
                          pathname === `/${menu.link}` ? "page" : undefined
                        }
                      >
                        {menu.name}
                      </Link>

                      {menu.children && (
                        <div
                          className={`dropdown-main ${
                            state.showSubCategory
                              ? "sub-dropdown"
                              : "dropdown-for-desktop"
                          } shadow-[rgba(0,0,0,0.24)_0px_3px_8px]`}
                        >
                          {state.showSubCategory &&
                          state.selectedSubCategory ? (
                            <SubCategoryDropdown
                              categoryData={state.selectedSubCategory}
                              subCategoryToggle={subCategoryToggle}
                            />
                          ) : (
                            <DropdownMain
                              subCategory={menu.children}
                              subCategoryToggle={subCategoryToggle}
                            />
                          )}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          <Link
            href="https://www.ckabirlagroup.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="header-right-logo header-logo-for-desktop"
            aria-label="CK Birla Group"
          >
            <Logo
              src={websiteLogo2 || "/img/home-logo-left-2.png"}
              alt="Home Logo Right"
            />
          </Link>
        </div>

        {/* Mobile Header */}
        <div className="header_inner header-inner-for-mobile">
          <div className="header-logo-section">
            <Link
              href="/"
              className="header_logo"
              onClick={() =>
                setState((prev) => ({ ...prev, showHeader: false }))
              }
              aria-label="Home"
            >
              <Logo
                src={websiteLogo || "/img/home-logo-left.png"}
                alt="Home Logo Left"
                width={50}
                height={50}
              />
            </Link>
            <div className="bg-gray-300 w-[2px] h-[40px]" />
            <Link
              href="https://www.ckabirlagroup.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="header_logo"
              onClick={() =>
                setState((prev) => ({ ...prev, showHeader: false }))
              }
              aria-label="CK Birla Group"
            >
              <Logo
                src={websiteLogo2 || "/img/home-logo-right.png"}
                alt="Home Logo Left"
                width={50}
                height={50}
              />
            </Link>
          </div>

          <nav
            className={`header_nav ${state.showHeader ? "show" : ""}`}
            aria-label="Mobile navigation"
          >
            {state.showMobielSubCategory ? (
              <MobileSubCategoryDropdown
                selectedMobileSubCategory={state.selectedMobileSubCategory}
                mobileSubCategoryToggle={mobileSubCategoryToggle}
              />
            ) : (
              <>
                {state.showMobileCategory && hasChildren ? (
                  <div className="mobile-category-dropdown">
                    <MobileCategoryDropdown
                      subCategory={activeMenuData?.children}
                      mobileSubCategoryToggle={mobileSubCategoryToggle}
                      toggleHeader={toggleHeader}
                      setShowMobileCategory={(val) =>
                        setState((prev) => ({
                          ...prev,
                          showMobileCategory: val,
                        }))
                      }
                      showMobileCategory={state.showMobileCategory}
                      title={activeMenuData?.name}
                    />
                  </div>
                ) : (
                  <ul>
                    {header?.map((menu) => (
                      <li key={menu.id}>
                        <Link
                          href={menu.clickable ? `/${menu.link}` : ""}
                          onClick={() => handleCategoryClick(menu.name)}
                          aria-current={
                            pathname === `/${menu.link}` ? "page" : undefined
                          }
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

          <button
            className={`ham ${state.showHeader ? "open" : ""}`}
            onClick={toggleHeader}
            aria-label="Toggle menu"
            aria-expanded={state.showHeader}
          >
            <div className="ham1"></div>
            <div className="ham2"></div>
            <div className="ham3"></div>
          </button>
        </div>
      </div>
    </header>
  );
});

Header.displayName = "Header";
export default Header;
