import React from "react";
import logoSvg from "../assets/images/logo.svg";
import logoMask from "../assets/images/logo-mask-56586a.png";
import logoBg from "../assets/images/tours-logo-bg-56586a.jpg";

const Header: React.FC = () => {
  return (
    <header className="bg-white relative">
      {/* Mask */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{
          height: "92px",
          visibility: "hidden",
          background: "#1CA8CB",
          zIndex: 0,
        }}
      />

      {/* Top Bar - Exact Figma dimensions: 1920x47px */}
      <div className="border-b border-[#E1E4E5]" style={{ height: "47px" }}>
        <div className="max-w-[1920px] mx-auto px-[72px] h-full">
          <div className="flex items-center justify-between h-full">
            {/* Left side - Contact info - Starting at x:72, y:9.5 */}
            <div className="flex items-center space-x-[20px]">
              {/* Location Item - 220.36x26px */}
              <div
                className="flex items-center space-x-[8px]"
                style={{ width: "220.36px", height: "26px" }}
              >
                {/* Location Icon - 10.5x14px */}
                <div
                  className="flex items-center justify-center flex-shrink-0"
                  style={{ width: "10.5px", height: "14px" }}
                >
                  <svg
                    className="w-full h-full"
                    fill="#0D0D0C"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                {/* Location Text - Inter 500, 14px, line-height 1.857 */}
                <span
                  className="font-inter font-medium text-[#0D0D0C] flex items-center"
                  style={{
                    fontSize: "14px",
                    lineHeight: "1.857em",
                    width: "202.22px",
                    height: "17px",
                  }}
                >
                  45 New Eskaton Road, Austria
                </span>
              </div>

              {/* Vertical Divider - 1x14px */}
              <div
                className="bg-[#999999]"
                style={{ width: "1px", height: "14px" }}
              ></div>

              {/* Time Item - 294.81x26px */}
              <div
                className="flex items-center space-x-[8px]"
                style={{ width: "294.81px", height: "26px" }}
              >
                {/* Time Icon - 14x14px */}
                <div
                  className="flex items-center justify-center flex-shrink-0"
                  style={{ width: "14px", height: "14px" }}
                >
                  <svg
                    className="w-full h-full"
                    fill="#0D0D0C"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                {/* Time Text */}
                <span
                  className="font-inter font-medium text-[#0D0D0C] flex items-center"
                  style={{
                    fontSize: "14px",
                    lineHeight: "1.857em",
                    width: "273.12px",
                    height: "17px",
                  }}
                >
                  Sun to Friday: 8.00 am - 7.00 pm, Austria
                </span>
              </div>
            </div>

            {/* Right side - Language + Auth links */}
            <div className="flex items-center space-x-[24px]">
              {/* Language selector - 100x34px */}
              <div className="hidden lg:flex items-center">
                <div
                  className="border border-[#E1E4E5] rounded-full relative"
                  style={{ width: "100px", height: "34px" }}
                >
                  {/* Button content - positioned at x:13, y:9 */}
                  <div
                    className="absolute flex items-center space-x-[4px]"
                    style={{
                      left: "13px",
                      top: "9px",
                      width: "77.09px",
                      height: "17px",
                    }}
                  >
                    {/* Language text - 65.83x17px */}
                    <span
                      className="font-inter font-normal text-[#0D0D0C]"
                      style={{
                        fontSize: "14px",
                        lineHeight: "1.143em",
                        width: "65.83px",
                        height: "17px",
                      }}
                    >
                      Language
                    </span>

                    {/* Dropdown Arrow - 8x4px */}
                    <div
                      className="bg-[#0D0D0C]"
                      style={{
                        width: "8px",
                        height: "4px",
                        clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                      }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Auth links - 266.05x28px */}
              <div
                className="flex items-center space-x-[16px]"
                style={{ width: "266.05px", height: "28px" }}
              >
                {/* FAQ Item - 24.56x26px */}
                <div
                  className="flex items-center justify-center"
                  style={{ width: "24.56px", height: "26px" }}
                >
                  <a
                    href="/faq"
                    className="font-inter font-medium text-[#0D0D0C] hover:text-primary flex items-center justify-center"
                    style={{
                      fontSize: "14px",
                      lineHeight: "1.857em",
                      width: "24.91px",
                      height: "17px",
                    }}
                  >
                    Faq
                  </a>
                </div>

                {/* Vertical Divider */}
                <div
                  className="bg-[#999999] self-center"
                  style={{ width: "1px", height: "14px" }}
                ></div>

                {/* Support Item - 53.66x26px */}
                <div
                  className="flex items-center justify-center"
                  style={{ width: "53.66px", height: "26px" }}
                >
                  <a
                    href="/support"
                    className="font-inter font-medium text-[#0D0D0C] hover:text-primary flex items-center justify-center"
                    style={{
                      fontSize: "14px",
                      lineHeight: "1.857em",
                      width: "54.19px",
                      height: "17px",
                    }}
                  >
                    Support
                  </a>
                </div>

                {/* Vertical Divider */}
                <div
                  className="bg-[#999999] self-center"
                  style={{ width: "1px", height: "14px" }}
                ></div>

                {/* Sign in/Register Item - 122.83x17px */}
                <div
                  className="flex items-center justify-center"
                  style={{ width: "122.83px", height: "17px" }}
                >
                  <a
                    href="/auth"
                    className="font-inter font-medium text-[#0D0D0C] hover:text-primary flex items-center"
                    style={{ fontSize: "14px", lineHeight: "1.857em" }}
                  >
                    <span
                      className="flex items-center justify-center"
                      style={{ width: "109.75px", height: "17px" }}
                    >
                      Sign in/ Register
                    </span>
                    {/* Arrow Icon - Font Awesome style */}
                    <span
                      className="ml-[4px] text-[#0D0D0C] flex items-center justify-center"
                      style={{
                        fontFamily: "Font Awesome 5 Free",
                        fontWeight: "900",
                        fontSize: "12.6px",
                        lineHeight: "2.063em",
                        width: "9.65px",
                        height: "26px",
                      }}
                    ></span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-white">
        <div className="w-full">
          <div
            className="flex items-center justify-between"
            style={{ height: "92px" }}
          >
            {/* Logo - Tours with masked background */}
            <div className="flex items-center">
              <div
                className="relative flex items-center justify-center"
                style={{
                  height: "92px",
                  width: "364.8px",
                  backgroundColor: "#1CA8CB",
                  WebkitMask: `url(${logoMask}) no-repeat center/cover`,
                  mask: `url(${logoMask}) no-repeat center/cover`,
                  marginLeft: "-32px",
                }}
              >
                {/* Background Image */}
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `url(${logoBg})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    WebkitMask: `url(${logoMask}) no-repeat center/cover`,
                    mask: `url(${logoMask}) no-repeat center/cover`,
                  }}
                />

                {/* Logo SVG */}
                <div className="relative z-10 flex items-center justify-center h-full w-full">
                  <img
                    src={logoSvg}
                    alt="Tours Logo"
                    className="h-14 w-auto object-contain"
                    style={{
                      filter: "brightness(0) invert(1)",
                      maxWidth: "200px",
                      display: "block",
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Navigation Menu */}
            <nav className="hidden md:flex items-center space-x-8 px-8">
              <div className="relative group">
                <a
                  href="/"
                  className="text-dark font-inter font-medium hover:text-primary flex items-center space-x-1"
                >
                  <span>Home</span>
                  <svg
                    className="w-3 h-3"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
              </div>
              <a
                href="/about"
                className="text-dark font-inter font-medium hover:text-primary"
              >
                About Us
              </a>
              <div className="relative group">
                <a
                  href="/destinations"
                  className="text-dark font-inter font-medium hover:text-primary flex items-center space-x-1"
                >
                  <span>Destinations</span>
                  <svg
                    className="w-3 h-3"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
              </div>
              <a
                href="/services"
                className="text-dark font-inter font-medium hover:text-primary"
              >
                Services
              </a>
              <div className="relative group">
                <a
                  href="/trip"
                  className="text-dark font-inter font-medium hover:text-primary flex items-center space-x-1"
                >
                  <span>Trip</span>
                  <svg
                    className="w-3 h-3"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
              </div>
              <div className="relative group">
                <a
                  href="/pages"
                  className="text-dark font-inter font-medium hover:text-primary flex items-center space-x-1"
                >
                  <span>Pages</span>
                  <svg
                    className="w-3 h-3"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
              </div>
              <div className="relative group">
                <a
                  href="/blog"
                  className="text-dark font-inter font-medium hover:text-primary flex items-center space-x-1"
                >
                  <span>Blog</span>
                  <svg
                    className="w-3 h-3"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
              </div>
              <a
                href="/contact"
                className="text-dark font-inter font-medium hover:text-primary"
              >
                Contact Us
              </a>
            </nav>

            {/* CTA Button */}
            <div className="flex items-center space-x-4 pr-8">
              <button
                className="text-white font-inter font-medium px-6 py-3 rounded-full flex items-center space-x-2 transition-colors"
                style={{
                  background: "#113D48",
                  fontSize: "14px",
                }}
              >
                <span>Request A Quote</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>

              {/* Mobile menu button */}
              <div className="md:hidden">
                <button className="text-dark hover:text-primary">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
