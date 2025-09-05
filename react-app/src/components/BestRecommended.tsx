import React from "react";

const BestRecommended: React.FC = () => {
  const tours = [
    {
      id: 1,
      title: "Ghorepani Poon Hill Trek",
      location: "Bhutan, Pokhara",
      price: "$569.00",
      duration: "5 Days",
      image: "/images/tour-box-2-4512ec.jpg",
      position: { x: 12, y: 25 },
    },
    {
      id: 2,
      title: "Langtang Valley Trekking",
      location: "Bhutan, India, Pokhara",
      price: "$600.00",
      duration: "6 Days",
      image: "/images/tour-box-3-4512ec.jpg",
      position: { x: 348, y: 25 },
    },
    {
      id: 3,
      title: "Short Trek around Pokhara",
      location: "Bhutan, India, Tibet",
      price: "$250.00",
      duration: "6 Days",
      image: "/images/tour-box-4-4512ec.jpg",
      position: { x: 684, y: 25 },
    },
    {
      id: 4,
      title: "Island Peak Climbing",
      location: "Nepal, Pokhara, Tibet",
      price: "$569.00",
      duration: "3 Days",
      image: "/images/tour-box-1-4512ec.jpg",
      position: { x: 1020, y: 25 },
    },
  ];

  return (
    <section
      className="relative py-0"
      style={{
        backgroundImage: "url('/images/best-recommended-bg-full.jpg')",
        backgroundSize: "100% auto",
        backgroundPosition: "center top",
        backgroundRepeat: "no-repeat",
        width: "100%",
        minHeight: "1043px",
      }}
    >
      <div className="relative z-10 max-w-[1920px] mx-auto px-4">
        {/* Section Headers */}
        <div className="text-center mb-16">
          {/* Subtitle */}
          <p
            className="text-dark font-montez text-[40px] leading-[1em] mb-4"
            style={{
              position: "absolute",
              left: "50%",
              top: "120px",
              transform: "translateX(-50%)",
              width: "335px",
            }}
          >
            Best Recommended Places
          </p>

          {/* Main Title */}
          <h2
            className="text-dark font-manrope text-[48px] font-bold leading-[1.33em] text-center whitespace-nowrap"
            style={{
              position: "absolute",
              left: "50%",
              top: "155px",
              transform: "translateX(-50%)",
            }}
          >
            Popular Destination we offer for all
          </h2>

          {/* Description */}
          <p
            className="text-dark font-inter text-[18px] leading-[1.75em] text-center"
            style={{
              position: "absolute",
              left: "50%",
              top: "242px",
              transform: "translateX(-50%)",
              width: "687px",
            }}
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor
            <br />
            incididunt ut labore et dolore magna aliqua.
          </p>
        </div>

        {/* Tours Container */}
        <div
          className="absolute"
          style={{
            left: "288px",
            top: "340px",
            width: "1344px",
            height: "608px",
          }}
        >
          {tours.map((tour, index) => (
            <div
              key={tour.id}
              className="absolute bg-white rounded-[16px] border border-gray-200 overflow-hidden shadow-lg"
              style={{
                width: "312px",
                height: "483px",
                left: `${tour.position.x}px`,
                top: `${tour.position.y}px`,
              }}
            >
              {/* Image Container */}
              <div
                className="relative bg-cover bg-center"
                style={{
                  height: "272px",
                  borderRadius: "16px 16px 0px 0px",
                  backgroundImage: `url('${tour.image}')`,
                }}
              >
                {/* Gradient Overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.2) 88%)",
                    borderRadius: "16px 16px 0px 0px",
                  }}
                ></div>
              </div>

              {/* Content - Using Absolute Positioning relative to card */}
              <div className="absolute inset-0">
                {/* Title - Position từ Figma */}
                <div
                  className="absolute"
                  style={{
                    left: "25px",
                    top: "285px",
                    width: "250px",
                    height: "24px",
                  }}
                >
                  <h3 className="text-dark font-manrope text-[18px] font-medium leading-[24px]">
                    {tour.title}
                  </h3>
                </div>

                {/* Location Icon */}
                <div
                  className="absolute"
                  style={{
                    left: "25px",
                    top: "325.99px",
                    width: "16px",
                    height: "16px",
                  }}
                >
                  <svg className="w-4 h-4" viewBox="0 0 16 16" fill="#6E7070">
                    <path d="M8 1a4.5 4.5 0 00-4.5 4.5c0 4.5 4.5 8.5 4.5 8.5s4.5-4 4.5-8.5A4.5 4.5 0 008 1z" />
                  </svg>
                </div>

                {/* Location Text */}
                <div
                  className="absolute"
                  style={{
                    left: "45px",
                    top: "315px",
                    width: "150px",
                    height: "20px",
                  }}
                >
                  <span className="text-gray-500 font-inter text-[16px] leading-[20px] whitespace-nowrap">
                    {tour.location}
                  </span>
                </div>

                {/* Price Container */}
                <div
                  className="absolute"
                  style={{
                    left: "25px",
                    top: "345px",
                    right: "25px",
                    height: "36px",
                  }}
                >
                  {/* Price */}
                  <span
                    className="absolute text-dark font-inter text-[24px] font-medium leading-[36px]"
                    style={{
                      left: "0px",
                      top: "3px",
                      width: "100.92px",
                      height: "29px",
                    }}
                  >
                    {tour.price}
                  </span>

                  {/* /Person */}
                  <span
                    className="absolute text-gray-500 font-inter text-[18px] leading-[24px]"
                    style={{
                      left: "100.56px",
                      top: "9px",
                      width: "66.4px",
                      height: "21px",
                    }}
                  >
                    /Person
                  </span>
                </div>

                {/* Bottom Row - Duration và Book Now nằm ngang */}
                <div
                  className="absolute flex items-center justify-between"
                  style={{
                    left: "25px",
                    right: "25px",
                    top: "425px",
                    height: "48px",
                  }}
                >
                  {/* Duration */}
                  <div className="flex items-center gap-[8px]">
                    <svg className="w-4 h-4" viewBox="0 0 16 16" fill="#113D48">
                      <path d="M8 1a7 7 0 100 14A7 7 0 008 1zM8.5 4.5a.5.5 0 00-1 0v3.793L6.146 9.646a.5.5 0 10.708.708l2-2A.5.5 0 009 8V4.5z" />
                    </svg>
                    <span className="text-dark font-inter text-[16px] leading-[20px]">
                      {tour.duration}
                    </span>
                  </div>

                  {/* Book Now Button */}
                  <button
                    className="border border-gray-300 text-dark rounded-[48px] font-inter text-[16px] font-medium hover:bg-gray-50 transition-colors flex items-center gap-2"
                    style={{
                      width: "150px",
                      height: "48px",
                      paddingLeft: "20px",
                      paddingRight: "12px",
                    }}
                  >
                    <span>Book Now</span>
                    <div className="w-6 h-6 bg-dark rounded-full flex items-center justify-center">
                      <svg
                        className="w-4 h-3.5"
                        viewBox="0 0 16 14"
                        fill="none"
                        style={{ marginLeft: "2px" }}
                      >
                        <path
                          d="M0.47 0.41L15.52 6.5L0.47 13.58"
                          stroke="white"
                          strokeWidth="1"
                          fill="none"
                        />
                      </svg>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Dots */}
        <div
          className="absolute flex gap-[46px]"
          style={{
            left: "50%",
            transform: "translateX(-50%)",
            bottom: "20px",
          }}
        >
          <div className="w-4 h-4 border border-dark rounded-[8px]"></div>
          <div className="w-4 h-4 bg-primary border border-primary rounded-[8px]"></div>
          <div className="w-4 h-4 border border-dark rounded-[8px]"></div>
          <div className="w-4 h-4 border border-dark rounded-[8px]"></div>
          <div className="w-4 h-4 border border-dark rounded-[8px]"></div>
          <div className="w-4 h-4 border border-dark rounded-[8px]"></div>
          <div className="w-4 h-4 border border-dark rounded-[8px]"></div>
          <div className="w-4 h-4 border border-dark rounded-[8px]"></div>
        </div>
      </div>
    </section>
  );
};

export default BestRecommended;
