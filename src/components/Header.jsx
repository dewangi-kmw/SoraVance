import Image from "next/image";
import React, { useState } from "react";
import BorderButton from "./buttons/BorderButton";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Desktop Header */}
      <div className="hidden lg:flex justify-between items-center p-5 text-white w-full">
        {/* Logo */}
        <div>
          <img className="h-8 xl:h-10 w-full" src="/assets/logo.png" alt="logo" />
        </div>

        {/* Navigators */}
        <div className="flex gap-8 xl:gap-10 items-center text-sm font-semibold">
          <div>About Us</div>
          <div>Services</div>
          <div>Sectors & Corridors</div>
          <div>Clients</div>
          <div>Candidates</div>
          <div>Insights</div>
          <div>Team</div>

          <div>
            <BorderButton text="Start a Strategy Sprint" handler={() => {}} />
          </div>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="lg:hidden flex justify-between items-center p-5 w-full text-white">
        {/* Logo */}
        <div>
          <Image width={150} height={20} src="/assets/logo.png" alt="logo" />
        </div>

        {/* Hamburger Button */}
        <button
          className="cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-8 h-8"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            {isOpen ? (
              <path
                fillRule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 
                1.414L11.414 10l4.293 4.293a1 1 0 
                01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 
                01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 
                010-1.414z"
                clipRule="evenodd"
              />
            ) : (
              <path d="M3 5h14v1H3V5zm0 4h14v1H3V9zm0 4h14v1H3v-1z" />
            )}
          </svg>
        </button>
      </div>

      {/* Sidebar Overlay */}
      <div
        className={`fixed inset-0 bg-opacity-50 z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar Menu */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-[#1f0a3b] text-white z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col gap-5 p-6 text-lg font-medium">
          <div>About Us</div>
          <div>Services</div>
          <div>Sectors & Corridors</div>
          <div>Clients</div>
          <div>Candidates</div>
          <div>Insights</div>
          <div>Team</div>
        </div>
      </div>
    </>
  );
};

export default Header;
