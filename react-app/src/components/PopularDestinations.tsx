import React from "react";

const PopularDestinations: React.FC = () => {
  const destinations = [
    {
      id: 1,
      name: "Belgium",
      image: "/images/destination-1-4cafde.jpg",
      tours: "22 Listing",
      width: "277px",
      height: "408px",
      position: { x: 0, y: 114 },
      zIndex: 1,
    },
    {
      id: 2,
      name: "Nepal",
      image: "/images/destination-2-1186de.jpg",
      tours: "22 Listing",
      width: "315px",
      height: "463px",
      position: { x: 190, y: 86 },
      zIndex: 2,
    },
    {
      id: 3,
      name: "Thailand",
      image: "/images/destination-thailand-1a1bb6.jpg",
      tours: "22 Listing",
      width: "432px",
      height: "636px",
      position: { x: 456, y: 0 },
      zIndex: 5,
    },
    {
      id: 4,
      name: "Maldives",
      image: "/images/destination-1-4cafde.jpg",
      tours: "22 Listing",
      width: "364px",
      height: "536px",
      position: { x: 790, y: 50 },
      zIndex: 2,
    },
    {
      id: 5,
      name: "Island",
      image: "/images/destination-2-1186de.jpg",
      tours: "22 Listing",
      width: "277px",
      height: "408px",
      position: { x: 1100, y: 114 },
      zIndex: 1,
    },
  ];

  return (
    <section className="pt-20 pb-20 bg-white">
      <div
        className="mx-auto px-4 sm:px-6 lg:px-8"
        style={{ maxWidth: "none" }}
      >
        {/* Section Header */}
        <div className="text-center mb-16">
          <p
            className="font-montez mb-4 flex items-center justify-center"
            style={{
              fontSize: "40px",
              lineHeight: "40px",
              fontWeight: "400",
              color: "#113D48",
              width: "199.26px",
              height: "40px",
              margin: "0 auto 16px auto",
            }}
          >
            Top Destination
          </p>
          <h2
            className="font-manrope font-bold mb-6 flex items-center justify-center"
            style={{
              fontSize: "48px",
              lineHeight: "64px",
              fontWeight: "700",
              color: "#113D48",
              width: "464.13px",
              height: "65px",
              margin: "0 auto 24px auto",
            }}
          >
            Popular Destination
          </h2>
        </div>

        {/* Destinations Container - Figma Layout */}
        <div
          className="relative mx-auto flex justify-center"
          style={{
            marginBottom: "80px",
            width: "100%",
            overflowX: "auto",
            overflowY: "visible",
          }}
        >
          <div
            className="relative"
            style={{
              width: "1377px",
              height: "636px",
              minWidth: "1377px",
              margin: "0 auto",
            }}
          >
            {destinations.map((destination) => (
              <div
                key={destination.id}
                className="absolute group cursor-pointer"
                style={{
                  left: `${destination.position.x}px`,
                  top: `${destination.position.y}px`,
                  width: destination.width,
                  height: destination.height,
                  zIndex: destination.zIndex,
                }}
              >
                {/* Image Container */}
                <div
                  className="relative overflow-hidden group-hover:scale-105 transition-transform duration-300 shadow-lg"
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "24px",
                  }}
                >
                  <div
                    className="w-full h-full bg-cover bg-center bg-no-repeat"
                    style={{
                      backgroundImage: `url(${destination.image})`,
                      borderRadius: "24px",
                    }}
                  >
                    {/* Gradient Overlay */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(0, 0, 0, 0.3) 90%)",
                        borderRadius: "24px",
                      }}
                    />

                    {/* Content Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                      <h3
                        className="font-manrope font-semibold mb-2"
                        style={{
                          fontSize: "24px",
                          lineHeight: "1.417em",
                        }}
                      >
                        {destination.name}
                      </h3>
                      <p
                        className="font-inter mb-4"
                        style={{
                          fontSize: "16px",
                          lineHeight: "1.625em",
                        }}
                      >
                        {destination.tours}
                      </p>

                      {/* View All Button */}
                      <button
                        className="border border-white rounded-full px-6 py-2 font-inter font-normal hover:bg-white hover:text-black transition-colors inline-flex items-center space-x-2"
                        style={{
                          fontSize: "16px",
                          lineHeight: "1.625em",
                          textTransform: "capitalize",
                        }}
                      >
                        <span>View All</span>
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PopularDestinations;
