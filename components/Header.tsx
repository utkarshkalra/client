import React from "react";
import { useMobileMenu } from "../hooks/useMobileMenu";
import { useIsMobile } from "../hooks/useScreenSize";
import Link from "next/link";
import { navigationItems, SubNavItem } from "../data/services";
import Logo from "./Logo";
import { HiMenu, HiX } from "react-icons/hi";
import { FiChevronRight } from "react-icons/fi";

interface HeaderProps {
  className?: string;
}

const Header: React.FC<HeaderProps> = ({ className = "" }) => {
  const { isOpen, toggle, close } = useMobileMenu();
  const isMobile = useIsMobile();
  const [activeDropdown, setActiveDropdown] = React.useState<string | null>(
    null
  );
  const [hoverTimeout, setHoverTimeout] = React.useState<NodeJS.Timeout | null>(
    null
  );
  const [mobileExpandedItems, setMobileExpandedItems] = React.useState<
    Set<string>
  >(new Set());

  const handleMouseEnter = (label: string) => {
    if (hoverTimeout) {
      clearTimeout(hoverTimeout);
      setHoverTimeout(null);
    }
    setActiveDropdown(label);
  };

  const handleMouseLeave = () => {
    const timeout = setTimeout(() => {
      setActiveDropdown(null);
    }, 150); // Small delay to allow moving to dropdown
    setHoverTimeout(timeout);
  };

  const handleDropdownMouseEnter = () => {
    if (hoverTimeout) {
      clearTimeout(hoverTimeout);
      setHoverTimeout(null);
    }
  };

  const handleDropdownMouseLeave = () => {
    setActiveDropdown(null);
  };

  const toggleMobileItem = (itemLabel: string) => {
    setMobileExpandedItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(itemLabel)) {
        newSet.delete(itemLabel);
      } else {
        newSet.add(itemLabel);
      }
      return newSet;
    });
  };

  const renderSubItems = (
    subItems: SubNavItem[],
    index: number,
    length: number
  ) => {
    // Calculate optimal number of columns based on content
    const totalItems = subItems.length;
    let columns = 1;

    if (totalItems > 6) {
      columns = 3;
    } else if (totalItems > 3) {
      columns = 2;
    }

    const itemsPerColumn = Math.ceil(totalItems / columns);

    return (
      <div
        className={`grid gap-4 ${
          columns === 1
            ? "grid-cols-1"
            : columns === 2
            ? "grid-cols-2"
            : "grid-cols-3"
        }`}
      >
        {Array.from({ length: columns }, (_, columnIndex) => (
          <div key={columnIndex} className="space-y-2">
            {subItems
              .slice(
                columnIndex * itemsPerColumn,
                (columnIndex + 1) * itemsPerColumn
              )
              .map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="block text-gray-700 hover:text-orange-600 transition-colors duration-200 text-sm py-1 flex items-center whitespace-nowrap"
                >
                  <FiChevronRight className="w-3 h-3 mr-2 text-orange-500 flex-shrink-0" />
                  {item.label}
                </Link>
              ))}
          </div>
        ))}
      </div>
    );
  };

  const DesktopNavMenu = () => {
    return (
      <ul className="hidden md:flex items-center space-x-8">
        {navigationItems.map((item, i) => (
          <li
            key={item.label}
            className="relative"
            onMouseEnter={() => handleMouseEnter(item.label)}
            onMouseLeave={handleMouseLeave}
          >
            {item.isALink ? (
              <Link
                href={item.href || "#"}
                className={`text-gray-700 hover:text-orange-600 transition-colors duration-200 flex items-center ${
                  activeDropdown === item.label ? "text-orange-600" : ""
                }`}
              >
                {item.label}
                {item.hasDropdown && (
                  <FiChevronRight className="w-4 h-4 ml-1 transform rotate-90" />
                )}
              </Link>
            ) : (
              <span
                className={`text-gray-700 hover:text-orange-600 transition-colors duration-200 flex items-center cursor-pointer ${
                  activeDropdown === item.label ? "text-orange-600" : ""
                }`}
              >
                {item.label}
              </span>
            )}

            {/* Dropdown Menu */}
            {/* {item.hasDropdown && ( */}
            {item.hasDropdown && activeDropdown === item.label && (
              <div
                className={`absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 p-6 min-w-max max-w-4xl`}
                style={{
                  maxWidth: "calc(100vw - 2rem)",
                  left: "50%",
                  transform: "translateX(-50%)",
                }}
                onMouseEnter={handleDropdownMouseEnter}
                onMouseLeave={handleDropdownMouseLeave}
              >
                {item.subItems &&
                  renderSubItems(item.subItems, i, navigationItems.length)}
              </div>
            )}
          </li>
        ))}
      </ul>
    );
  };

  const MobileNavMenu = () => {
    return (
      <div className="md:hidden fixed top-0 pt-22 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 max-h-screen overflow-y-auto">
        <div className="px-4 py-6 space-y-2">
          {navigationItems.map((item) => (
            <div key={item.label}>
              {item.hasDropdown ? (
                // Collapsible item with dropdown
                <div>
                  <button
                    onClick={() => toggleMobileItem(item.label)}
                    className="w-full text-left text-gray-800 hover:text-gray-600 transition-colors duration-200 py-2 text-sm flex items-center justify-between"
                  >
                    <span
                      className={`${
                        mobileExpandedItems.has(item.label)
                          ? "text-orange-600"
                          : ""
                      }`}
                    >
                      {item.label}
                    </span>
                    <FiChevronRight
                      className={`w-4 h-4 text-orange-600 transition-transform duration-200 ${
                        mobileExpandedItems.has(item.label) ? "rotate-90" : ""
                      }`}
                    />
                  </button>
                  {mobileExpandedItems.has(item.label) && item.subItems && (
                    <div className="ml-4 mt-2 space-y-1 border-l border-gray-200 pl-4">
                      {item.subItems.map((subItem) => (
                        <Link
                          key={subItem.label}
                          href={subItem.href}
                          className="block text-gray-600 hover:text-orange-600 transition-colors duration-200 py-1 text-xs flex items-center"
                          onClick={close}
                        >
                          <FiChevronRight className="w-3 h-3 mr-2 text-orange-500" />
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                // Regular link without dropdown
                <Link
                  href={item.href || "#"}
                  className="block text-gray-800 hover:text-gray-600 transition-colors duration-200 py-2 text-sm"
                  onClick={close}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <header
      className={`w-full bg-white border-b border-gray-200 md:relative md:static fixed top-0 left-0 z-50 ${className}`}
    >
      <nav className="container mx-auto px-4 py-6 flex items-center justify-between bg-white border-b border-gray-200 md:relative md:static  fixed top-0 left-0 z-999">
        <Logo />

        {isMobile ? (
          <>
            <button
              onClick={toggle}
              aria-label="Toggle mobile menu"
              className="md:hidden p-2 text-gray-700 hover:text-gray-900 transition-colors duration-200"
            >
              {isOpen ? (
                <HiX className="w-6 h-6" />
              ) : (
                <HiMenu className="w-6 h-6" />
              )}
            </button>
          </>
        ) : (
          <>
            {/* Desktop Navigation */}
            <DesktopNavMenu />
          </>
        )}
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <>
          <MobileNavMenu />
        </>
      )}
    </header>
  );
};

export default Header;
