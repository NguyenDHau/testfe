import React from "react";

const TourGuide: React.FC = () => {
  const guides = [
    {
      id: 1,
      name: "Jane Cooper",
      role: "Tourist Guide",
      image: "/images/team-1-2-56586a.jpg",
      position: { x: 12, y: 25 },
    },
    {
      id: 2,
      name: "Guy Hawkins",
      role: "Tourist Guide",
      image: "/images/team-1-3-56586a.jpg",
      position: { x: 348, y: 25 },
    },
    {
      id: 3,
      name: "Jenny Wilson",
      role: "Tourist Guide",
      image: "/images/team-1-4-56586a.jpg",
      position: { x: 684, y: 25 },
    },
    {
      id: 4,
      name: "Jacob Jones",
      role: "Tourist Guide",
      image: "/images/team-1-1-56586a.jpg",
      position: { x: 1020, y: 25 },
    },
  ];

  return (
    <section
      className="relative py-0"
      style={{
        backgroundImage: "url('/images/tour-guide-bg-46bb03.jpg')",
        backgroundSize: "100% 100%",
        backgroundPosition: "center center",
        backgroundRepeat: "no-repeat",
        width: "1920px",
        height: "854px",
        margin: "0 auto",
      }}
    >
      <div className="relative z-10 h-full">
        {/* Section Headers */}
        <div className="text-center">
          {/* Subtitle */}
          <p
            className="text-dark font-montez text-[40px] leading-[1em] text-center absolute"
            style={{
              left: "850.41px",
              top: "120px",
              width: "219.56px",
              height: "40px",
            }}
          >
            Meet with Guide
          </p>

          {/* Main Title */}
          <h2
            className="text-dark font-manrope text-[48px] font-bold leading-[1.33em] text-center absolute"
            style={{
              left: "834.56px",
              top: "155px",
              width: "251.26px",
              height: "65px",
            }}
          >
            Tour Guide
          </h2>
        </div>

        {/* Guides Container */}
        <div
          className="absolute"
          style={{
            left: "288px",
            top: "244px",
            width: "1344px",
            height: "515px",
          }}
        >
          {guides.map((guide) => (
            <div
              key={guide.id}
              className="absolute"
              style={{
                left: `${guide.position.x}px`,
                top: `${guide.position.y}px`,
                width: "312px",
                height: "390px",
              }}
            >
              {/* Avatar Circle - Top position */}
              <div
                className="absolute"
                style={{
                  left: "56px",
                  top: "0px",
                  width: "200px",
                  height: "200px",
                  zIndex: 10,
                }}
              >
                {/* White Border */}
                <div
                  className="absolute inset-0 rounded-full border-[3px] border-white bg-white"
                  style={{
                    width: "200px",
                    height: "200px",
                  }}
                ></div>

                {/* Avatar Image */}
                <div
                  className="absolute rounded-full overflow-hidden"
                  style={{
                    left: "3px",
                    top: "3px",
                    width: "194px",
                    height: "194px",
                  }}
                >
                  <img
                    src={guide.image}
                    alt={guide.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Info Card - Below avatar */}
              <div
                className="absolute bg-white rounded-[16px] shadow-lg"
                style={{
                  left: "0px",
                  top: "100px",
                  width: "312px",
                  height: "290px",
                  zIndex: 5,
                }}
              >
                {/* Card Content Background */}
                <div
                  className="absolute bg-light-blue rounded-[16px]"
                  style={{
                    left: "16px",
                    top: "130px",
                    width: "280px",
                    height: "144px",
                  }}
                >
                  {/* Name */}
                  <div
                    className="absolute"
                    style={{
                      left: "50%",
                      top: "16px",
                      transform: "translateX(-50%)",
                      textAlign: "center",
                    }}
                  >
                    <h3 className="text-dark font-manrope text-[24px] font-semibold leading-[1.4em] whitespace-nowrap">
                      {guide.name}
                    </h3>
                  </div>

                  {/* Role */}
                  <div
                    className="absolute"
                    style={{
                      left: "50%",
                      top: "50px",
                      transform: "translateX(-50%)",
                      textAlign: "center",
                    }}
                  >
                    <p className="text-dark font-inter text-[16px] leading-[1.6em] whitespace-nowrap">
                      {guide.role}
                    </p>
                  </div>

                  {/* Social Media Icons */}
                  <div
                    className="absolute flex gap-[5px]"
                    style={{
                      left: "50%",
                      top: "88px",
                      transform: "translateX(-50%)",
                    }}
                  >
                    {/* Facebook */}
                    <div className="w-8 h-8 border border-primary rounded-[16px] flex items-center justify-center hover:bg-primary group transition-colors cursor-pointer">
                      <svg
                        className="w-3.5 h-3.5 text-primary group-hover:text-white"
                        viewBox="0 0 14 14"
                        fill="currentColor"
                      >
                        <path d="M9.5 2.5h1.5v-2.5h-1.5c-1.5 0-2.5 1-2.5 2.5v1h-1.5v2.5h1.5v7h2.5v-7h1.5l0.5-2.5h-2v-1c0-0.5 0.5-0.5 0.5-0.5z" />
                      </svg>
                    </div>

                    {/* Twitter */}
                    <div className="w-8 h-8 border border-primary rounded-[16px] flex items-center justify-center hover:bg-primary group transition-colors cursor-pointer">
                      <svg
                        className="w-3.5 h-3.5 text-primary group-hover:text-white"
                        viewBox="0 0 14 14"
                        fill="currentColor"
                      >
                        <path d="M14 2.5c-0.5 0.2-1.1 0.4-1.7 0.5 0.6-0.4 1.1-1 1.3-1.7-0.6 0.3-1.2 0.6-1.9 0.7-0.5-0.6-1.3-1-2.1-1-1.6 0-2.9 1.3-2.9 2.9 0 0.2 0 0.5 0.1 0.7-2.4-0.1-4.5-1.3-5.9-3-0.2 0.4-0.4 0.9-0.4 1.4 0 1 0.5 1.9 1.3 2.4-0.5 0-0.9-0.1-1.3-0.4v0c0 1.4 1 2.6 2.3 2.9-0.2 0.1-0.5 0.1-0.8 0.1-0.2 0-0.4 0-0.6-0.1 0.4 1.3 1.6 2.2 3 2.2-1.1 0.9-2.5 1.4-4 1.4-0.3 0-0.5 0-0.8 0 1.5 1 3.3 1.6 5.2 1.6 6.3 0 9.7-5.2 9.7-9.7v-0.4c0.7-0.5 1.3-1.1 1.8-1.8z" />
                      </svg>
                    </div>

                    {/* Instagram */}
                    <div className="w-8 h-8 border border-primary rounded-[16px] flex items-center justify-center hover:bg-primary group transition-colors cursor-pointer">
                      <svg
                        className="w-3.5 h-3.5 text-primary group-hover:text-white"
                        viewBox="0 0 14 14"
                        fill="currentColor"
                      >
                        <path d="M7 1.3c1.9 0 2.1 0 2.8 0.1 0.7 0 1.1 0.2 1.3 0.3 0.3 0.1 0.6 0.3 0.8 0.5s0.4 0.5 0.5 0.8c0.1 0.2 0.3 0.6 0.3 1.3 0.1 0.7 0.1 0.9 0.1 2.8s0 2.1-0.1 2.8c0 0.7-0.2 1.1-0.3 1.3-0.1 0.3-0.3 0.6-0.5 0.8s-0.5 0.4-0.8 0.5c-0.2 0.1-0.6 0.3-1.3 0.3-0.7 0.1-0.9 0.1-2.8 0.1s-2.1 0-2.8-0.1c-0.7 0-1.1-0.2-1.3-0.3-0.3-0.1-0.6-0.3-0.8-0.5s-0.4-0.5-0.5-0.8c-0.1-0.2-0.3-0.6-0.3-1.3-0.1-0.7-0.1-0.9-0.1-2.8s0-2.1 0.1-2.8c0-0.7 0.2-1.1 0.3-1.3 0.1-0.3 0.3-0.6 0.5-0.8s0.5-0.4 0.8-0.5c0.2-0.1 0.6-0.3 1.3-0.3 0.7-0.1 0.9-0.1 2.8-0.1m0-1.3c-1.9 0-2.2 0-2.9 0.1s-1.2 0.2-1.6 0.4c-0.4 0.2-0.8 0.4-1.2 0.8s-0.6 0.8-0.8 1.2c-0.2 0.4-0.3 0.9-0.4 1.6-0.1 0.7-0.1 1-0.1 2.9s0 2.2 0.1 2.9 0.2 1.2 0.4 1.6c0.2 0.4 0.4 0.8 0.8 1.2s0.8 0.6 1.2 0.8c0.4 0.2 0.9 0.3 1.6 0.4 0.7 0.1 1 0.1 2.9 0.1s2.2 0 2.9-0.1 1.2-0.2 1.6-0.4c0.4-0.2 0.8-0.4 1.2-0.8s0.6-0.8 0.8-1.2c0.2-0.4 0.3-0.9 0.4-1.6 0.1-0.7 0.1-1 0.1-2.9s0-2.2-0.1-2.9-0.2-1.2-0.4-1.6c-0.2-0.4-0.4-0.8-0.8-1.2s-0.8-0.6-1.2-0.8c-0.4-0.2-0.9-0.3-1.6-0.4-0.7-0.1-1-0.1-2.9-0.1z" />
                        <circle
                          cx="7"
                          cy="7"
                          r="3.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="0.5"
                        />
                        <circle cx="10.5" cy="3.5" r="0.9" />
                      </svg>
                    </div>

                    {/* LinkedIn */}
                    <div className="w-8 h-8 border border-primary rounded-[16px] flex items-center justify-center hover:bg-primary group transition-colors cursor-pointer">
                      <svg
                        className="w-3.5 h-3.5 text-primary group-hover:text-white"
                        viewBox="0 0 14 14"
                        fill="currentColor"
                      >
                        <path d="M3.3 1.7c0 1-0.8 1.8-1.8 1.8s-1.8-0.8-1.8-1.8 0.8-1.8 1.8-1.8 1.8 0.8 1.8 1.8zM3.2 4.6h-2.9v9.4h2.9v-9.4zM14 9.2v4.8h-2.9v-4.5c0-1.2-0.4-2-1.4-2-0.8 0-1.2 0.5-1.4 1 0 0.1-0.1 0.3-0.1 0.5v5h-2.9s0-8.1 0-8.9h2.9v1.3c0.4-0.6 1.1-1.5 2.7-1.5 2 0 3.5 1.3 3.5 4.1z" />
                      </svg>
                    </div>
                  </div>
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
            bottom: "85px",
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

export default TourGuide;
