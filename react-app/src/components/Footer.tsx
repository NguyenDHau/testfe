import React from "react";
import logoSvg from "../assets/images/logo.svg";
import planeIcon from "../assets/images/plane-icon.svg";
import phoneIcon from "../assets/images/phone-icon.svg";
import envelopeIcon from "../assets/images/envelope-icon.svg";
import locationIcon from "../assets/images/location-icon.svg";
import paymentCards from "../assets/images/payment-cards-56586a.png";

const Footer: React.FC = () => {
  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Tour Guide", href: "/tour-guide" },
    { name: "Contact Us", href: "/contact" },
  ];

  const instagramImages = [
    "/images/gallery-1-1-56586a.jpg",
    "/images/gallery-1-2-56586a.jpg",
    "/images/gallery-1-3-56586a.jpg",
    "/images/gallery-1-4-56586a.jpg",
    "/images/gallery-1-5-56586a.jpg",
    "/images/gallery-1-6-56586a.jpg",
  ];

  return (
    <footer
      className="relative bg-white"
      style={{
        width: "1920px",
        height: "782px",
        margin: "0 auto",
      }}
    >
      {/* Newsletter Section */}
      <div
        className="absolute border-b border-gray-border"
        style={{
          left: "300px",
          top: "96px",
          width: "1320px",
          height: "181px",
        }}
      >
        {/* Newsletter Title */}
        <h2
          className="text-dark font-manrope text-[40px] font-semibold leading-[1.327em] uppercase absolute"
          style={{
            left: "0px",
            top: "23px",
            width: "536px",
            height: "106px",
          }}
        >
          get updated the latest newsletter
        </h2>

        {/* Newsletter Form */}
        <div
          className="absolute flex"
          style={{
            left: "660px",
            top: "45px",
            width: "660px",
            height: "64px",
          }}
        >
          {/* Input */}
          <div className="relative">
            <input
              type="email"
              placeholder="Enter your Email"
              className="bg-white border border-gray text-gray font-inter text-[14px] rounded-[32px] px-4 py-5 w-[415px] h-[62px] focus:outline-none focus:border-primary"
              style={{ backdropFilter: "blur(5px)" }}
            />
          </div>

          {/* Subscribe Button */}
          <button className="bg-dark text-white rounded-[48px] flex items-center justify-center ml-4 px-8 hover:bg-opacity-90 transition-colors">
            <span className="font-inter text-[16px] uppercase mr-2 whitespace-nowrap">
              Subscribe Now
            </span>
            <div className="w-6 h-6 flex items-center justify-center">
              <img src={planeIcon} alt="Send" className="w-6 h-6" />
            </div>
          </button>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="absolute" style={{ top: "300px", width: "100%" }}>
        {/* Company Info */}
        <div
          className="absolute"
          style={{
            left: "300px",
            top: "55px",
            width: "310px",
          }}
        >
          {/* Logo */}
          <div className="mb-16">
            <img
              alt="Tours Logo"
              className="w-[197px] h-14 object-contain"
              src={logoSvg}
              style={{
                filter: "brightness(0)",
                maxWidth: "197px",
                display: "block",
              }}
            />
          </div>

          {/* Description */}
          <p
            className="text-gray-600 font-inter text-[16px] leading-[1.75em] mb-6"
            style={{ width: "310px", height: "76px", marginBottom: "50px" }}
          >
            Rapidiously myocardinate cross-platform intellectual capital model.
            Appropriately create interactive infrastructures
          </p>

          {/* Social Media Icons */}
          <div className="flex gap-2">
            {/* Facebook */}
            <div className="w-8 h-8 bg-light-blue rounded-[16px] flex items-center justify-center cursor-pointer hover:bg-primary transition-colors group">
              <svg
                className="w-4 h-4 text-primary group-hover:text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </div>

            {/* Twitter */}
            <div className="w-8 h-8 bg-light-blue rounded-[16px] flex items-center justify-center cursor-pointer hover:bg-primary transition-colors group">
              <svg
                className="w-4 h-4 text-primary group-hover:text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
              </svg>
            </div>

            {/* Instagram */}
            <div className="w-8 h-8 bg-light-blue rounded-[16px] flex items-center justify-center cursor-pointer hover:bg-primary transition-colors group">
              <svg
                className="w-4 h-4 text-primary group-hover:text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.297-3.323C5.902 8.197 7.053 7.707 8.35 7.707s2.448.49 3.323 1.297c.897.897 1.387 2.048 1.387 3.345s-.49 2.448-1.387 3.345c-.875.807-2.026 1.297-3.323 1.297zm7.718 0c-1.297 0-2.448-.49-3.323-1.297-.897-.897-1.387-2.048-1.387-3.345s.49-2.448 1.387-3.345c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.897.897 1.387 2.048 1.387 3.345s-.49 2.448-1.387 3.345c-.875.807-2.026 1.297-3.323 1.297z" />
              </svg>
            </div>

            {/* LinkedIn */}
            <div className="w-8 h-8 bg-light-blue rounded-[16px] flex items-center justify-center cursor-pointer hover:bg-primary transition-colors group">
              <svg
                className="w-4 h-4 text-primary group-hover:text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </div>

            {/* YouTube */}
            <div className="w-8 h-8 bg-light-blue rounded-[16px] flex items-center justify-center cursor-pointer hover:bg-primary transition-colors group">
              <svg
                className="w-4 h-4 text-primary group-hover:text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div
          className="absolute"
          style={{
            left: "710px",
            top: "36px",
          }}
        >
          <h3 className="text-dark font-manrope text-[24px] font-semibold mb-12">
            Quick Links
          </h3>
          <ul className="space-y-5">
            {quickLinks.map((link, index) => (
              <li key={index} className="flex items-center">
                <span className="text-gray-light font-bold text-[14px] mr-3">
                  ▶
                </span>
                <a
                  href={link.href}
                  className="text-gray-light font-inter text-[16px] hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Get In Touch */}
        <div
          className="absolute"
          style={{
            left: "943px",
            top: "36px",
            width: "260px",
          }}
        >
          <h3 className="text-dark font-manrope text-[24px] font-semibold mb-12">
            Get In Touch
          </h3>

          <div className="space-y-7">
            {/* Phone */}
            <div className="flex items-start">
              <div className="w-10 h-10 bg-light-blue rounded-[20px] flex items-center justify-center mr-4">
                <svg
                  className="w-4 h-4 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </div>
              <div>
                <div className="text-gray font-inter text-[16px] leading-[1.75em]">
                  +01 234 567 890
                </div>
                <div className="text-gray font-inter text-[16px] leading-[1.75em]">
                  +09 999 999 999
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start">
              <div className="w-10 h-10 bg-light-blue rounded-[20px] flex items-center justify-center mr-4">
                <svg
                  className="w-4 h-4 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div>
                <div className="text-gray font-inter text-[16px] leading-[1.75em]">
                  mailinfo00@tours.com
                </div>
                <div className="text-gray font-inter text-[16px] leading-[1.75em]">
                  support24@tours.com
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-start">
              <div className="w-10 h-10 bg-light-blue rounded-[20px] flex items-center justify-center mr-4">
                <svg
                  className="w-4 h-4 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <div className="text-gray font-inter text-[16px] leading-[1.75em]">
                789 Inner Lane, Holy park,
                <br />
                California, USA
              </div>
            </div>
          </div>
        </div>

        {/* Instagram Post */}
        <div
          className="absolute"
          style={{
            left: "1308px",
            top: "36px",
          }}
        >
          <h3 className="text-dark font-manrope text-[24px] font-semibold mb-12">
            Instagram Post
          </h3>

          <div
            className="grid grid-cols-3 gap-3"
            style={{ width: "312px", height: "204px" }}
          >
            {instagramImages.map((image, index) => (
              <div
                key={index}
                className="w-24 h-24 rounded-[4px] overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
              >
                <img
                  src={image}
                  alt={`Instagram ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div
        className="absolute w-full"
        style={{
          bottom: "0px",
          height: "68px",
          backgroundImage: "url('/images/footer-bg-449cba.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundColor: "#262A36",
        }}
      >
        <div className="flex items-center justify-between h-full px-[300px]">
          {/* Copyright */}
          <div className="flex items-center text-white font-inter text-[14px]">
            <span>Copyright 2025 </span>
            <a href="/" className="mx-1 hover:text-primary transition-colors">
              Tours
            </a>
            <span>. All Rights Reserved.</span>
          </div>

          {/* Payment Cards */}
          <div className="flex items-center">
            <span className="text-white font-inter text-[16px] mr-4">
              We Accept
            </span>
            <img
              src="/images/payment-cards-56586a.png"
              alt="Payment Cards"
              className="h-8"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
