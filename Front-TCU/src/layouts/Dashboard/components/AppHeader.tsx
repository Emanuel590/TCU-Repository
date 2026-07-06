import { useEffect, useRef, useState } from "react";

import { Link } from "react-router";
import { useSidebar } from "../hooks/SidebarContext";

const AppHeader: React.FC = () => {
  const [isApplicationMenuOpen, setApplicationMenuOpen] = useState(false);

  const { isMobileOpen, toggleSidebar, toggleMobileSidebar } = useSidebar();

  const handleToggle = () => {
    if (window.innerWidth >= 1024) {
      toggleSidebar();
    } else {
      toggleMobileSidebar();
    }
  };

  const toggleApplicationMenu = () => {
    setApplicationMenuOpen(!isApplicationMenuOpen);
  };

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 flex w-full bg-white border-gray-200 z-99999 lg:border-b">
      <div className="flex flex-col items-center justify-between grow lg:flex-row lg:px-6">
        <div className="flex items-center justify-between w-full gap-2 px-3 py-3 border-b border-gray-200 sm:gap-4 lg:justify-normal lg:border-b-0 lg:px-0 lg:py-4">
          <button
            type="button"
            className="items-center justify-center w-10 h-10 text-[#A888D0] border-gray-200 rounded-lg z-99999 lg:flex lg:h-11 lg:w-11 lg:border transition-all duration-200 ease-in-out hover:bg-[#A888D0]/10 hover:text-[#7C5DAF] hover:shadow-sm active:scale-95"
            onClick={handleToggle}
            aria-label="Toggle Sidebar"
          >
            {isMobileOpen ? (
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M6.22 7.28C5.93 6.99 5.93 6.51 6.22 6.22C6.51 5.93 6.99 5.93 7.28 6.22L12 10.94L16.72 6.22C17.01 5.93 17.49 5.93 17.78 6.22C18.07 6.51 18.07 6.99 17.78 7.28L13.06 12L17.78 16.72C18.07 17.01 18.07 17.49 17.78 17.78C17.49 18.07 17.01 18.07 16.72 17.78L12 13.06L7.28 17.78C6.99 18.07 6.51 18.07 6.22 17.78C5.93 17.49 5.93 17.01 6.22 16.72L10.94 12L6.22 7.28Z"
                  fill="currentColor"
                />
              </svg>
            ) : (
              <svg
                width="16"
                height="12"
                viewBox="0 0 16 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M0.58 1C0.58 0.59 0.92 0.25 1.33 0.25H14.67C15.08 0.25 15.42 0.59 15.42 1C15.42 1.41 15.08 1.75 14.67 1.75L1.33 1.75C0.92 1.75 0.58 1.41 0.58 1ZM0.58 11C0.58 10.59 0.92 10.25 1.33 10.25L14.67 10.25C15.08 10.25 15.42 10.59 15.42 11C15.42 11.41 15.08 11.75 14.67 11.75L1.33 11.75C0.92 11.75 0.58 11.41 0.58 11ZM1.33 5.25C0.92 5.25 0.58 5.59 0.58 6C0.58 6.41 0.92 6.75 1.33 6.75L8 6.75C8.41 6.75 8.75 6.41 8.75 6C8.75 5.59 8.41 5.25 8 5.25L1.33 5.25Z"
                  fill="currentColor"
                />
              </svg>
            )}
            {/* Cross Icon */}
          </button>

          <Link to="/" className="lg:hidden">
            <img
              src="./images/logo/logo.svg"
              alt="Logo"
            />
          </Link>

          <button
            type="button"
            onClick={toggleApplicationMenu}
            className="flex items-center justify-center w-10 h-10 text-[#A888D0] rounded-lg z-99999 hover:bg-gray-100 lg:hidden"
            aria-label="Toggle application menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M6 10.5C6.83 10.5 7.5 11.17 7.5 12V12.01C7.5 12.83 6.83 13.51 6 13.51C5.17 13.51 4.5 12.83 4.5 12.01V12C4.5 11.17 5.17 10.5 6 10.5ZM18 10.5C18.83 10.5 19.5 11.17 19.5 12V12.01C19.5 12.83 18.83 13.51 18 13.51C17.17 13.51 16.5 12.83 16.5 12.01V12C16.5 11.17 17.17 10.5 18 10.5ZM13.5 12C13.5 11.17 12.83 10.5 12 10.5C11.17 10.5 10.5 11.17 10.5 12V12.01C10.5 12.83 11.17 13.51 12 13.51C12.83 13.51 13.5 12.83 13.5 12.01V12Z"
                fill="currentColor"
              />
            </svg>
          </button>

        </div>
        <div
          className={`${
            isApplicationMenuOpen ? "flex" : "hidden"
          } items-center justify-between w-full gap-4 px-5 py-4 lg:flex shadow-theme-md lg:justify-end lg:px-0 lg:shadow-none`}
        >
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
