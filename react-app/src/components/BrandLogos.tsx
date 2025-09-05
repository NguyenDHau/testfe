import React from "react";

const BrandLogos: React.FC = () => {
  const brandLogos = [
    {
      id: 1,
      name: "Mountain Adventure",
      image: "/images/brand-mountain.svg",
    },
    {
      id: 2,
      name: "Adventure",
      image: "/images/brand-adventure.svg",
    },
    {
      id: 3,
      name: "Wanderlust",
      image: "/images/brand-wanderlust.svg",
    },
    {
      id: 4,
      name: "Explorer",
      image: "/images/brand-explorer.svg",
    },
    {
      id: 5,
      name: "Nature",
      image: "/images/brand-nature.svg",
    },
    {
      id: 6,
      name: "Blue Lake",
      image: "/images/brand-bluelake.svg",
    },
    {
      id: 7,
      name: "Journey",
      image: "/images/brand-journey.svg",
    },
    {
      id: 8,
      name: "Summit",
      image: "/images/brand-summit.svg",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="w-full max-w-[1920px] mx-auto">
        {/* Brand Logos Container - Exact Figma dimensions: 1776x150 */}
        <div
          className="mx-auto flex items-center justify-center"
          style={{
            width: "1776px",
            height: "150px",
            maxWidth: "100%",
          }}
        >
          {/* Desktop Layout */}
          <div className="hidden lg:flex items-center justify-between w-full">
            {brandLogos.map((brand, index) => (
              <div
                key={brand.id}
                className="flex items-center justify-center group cursor-pointer"
                style={{
                  width: "150px",
                  height: "150px",
                  marginLeft: index === 0 ? "25.5px" : "0",
                  marginRight: index === brandLogos.length - 1 ? "25.5px" : "0",
                }}
              >
                <div className="relative w-full h-full flex items-center justify-center">
                  {/* Logo Image */}
                  <img
                    src={brand.image}
                    alt={brand.name}
                    className="w-full h-full object-contain opacity-90 hover:opacity-100 transition-opacity duration-300"
                    style={{
                      maxWidth: "150px",
                      maxHeight: "150px",
                    }}
                  />

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-lg"></div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile/Tablet Layout */}
          <div className="lg:hidden w-full">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 px-4">
              {brandLogos.map((brand) => (
                <div
                  key={brand.id}
                  className="flex items-center justify-center group cursor-pointer"
                  style={{
                    width: "100%",
                    height: "100px",
                    maxWidth: "150px",
                    margin: "0 auto",
                  }}
                >
                  <div className="relative w-full h-full flex items-center justify-center">
                    {/* Logo Image */}
                    <img
                      src={brand.image}
                      alt={brand.name}
                      className="w-full h-full object-contain opacity-90 hover:opacity-100 transition-opacity duration-300"
                      style={{
                        maxWidth: "100px",
                        maxHeight: "100px",
                      }}
                    />

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-lg"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandLogos;
