import React from "react";

const About: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      name: "Andrew Simon",
      role: "Traveller",
      image: "/images/testi-2-1-56586a.png",
      rating: 5,
      quote:
        "A home that perfectly blends sustainability with luxury until discovered Ecoland Residence. The moment I stepped community, I knew it was where I wanted to live.",
      quoteColor: "primary",
    },
    {
      id: 2,
      name: "Angelina Rose",
      role: "Traveller",
      image: "/images/testi-2-3-56586a.png",
      rating: 5,
      quote:
        "Solar panels adorn the roof, harnessing renewable energy to power the home and even feed excess electricity back into the grid. High-performance insulation and triple-glazed",
      quoteColor: "primary",
    },
    {
      id: 3,
      name: "Maria Doe",
      role: "Traveller",
      image: "/images/testi-2-2-56586a.png",
      rating: 3,
      quote:
        "The home boasts sleek, contemporary architecture with clean lines and expansive windows, allowing natural light to flood the interiors It incorporates passive design principles",
      quoteColor: "primary",
    },
  ];

  return (
    <section
      className="relative py-0 w-full overflow-hidden"
      style={{
        backgroundImage: "url('/images/testimonial-bg-line-56586a.png')",
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundRepeat: "no-repeat",
        minHeight: "967px",
        aspectRatio: "1920/967",
      }}
    >
      <div className="relative z-10 h-full">
        {/* Decorative Shape */}
        <div
          className="absolute"
          style={{
            left: "5%",
            top: "30%",
            width: "85px",
            height: "50px",
            backgroundImage: "url('/images/testimonial-shape-56586a.png')",
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
          }}
        ></div>

        {/* Section Headers */}
        <div className="text-center">
          {/* Subtitle */}
          <p
            className="text-dark font-montez text-[2.5vw] md:text-[40px] leading-[1em] text-center absolute"
            style={{
              left: "50%",
              top: "12.4%",
              transform: "translateX(-50%)",
              whiteSpace: "nowrap",
            }}
          >
            Testimonial
          </p>

          {/* Main Title */}
          <h2
            className="text-dark font-manrope text-[3vw] md:text-[48px] font-bold leading-[1.327em] text-center absolute"
            style={{
              left: "50%",
              top: "16%",
              transform: "translateX(-50%)",
              whiteSpace: "nowrap",
            }}
          >
            What Client Say About us
          </h2>
        </div>

        {/* Testimonials Container */}
        <div
          className="absolute w-full px-4"
          style={{
            top: "28%",
            height: "60%",
          }}
        >
          {/* Testimonial Cards */}
          <div className="flex gap-4 lg:gap-[44px] overflow-x-auto lg:overflow-visible justify-center">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="bg-light-blue rounded-[24px] relative flex-shrink-0"
                style={{
                  width: "min(616px, 90vw)",
                  height: "335px",
                  marginLeft: index === 0 ? "22px" : "0",
                }}
              >
                {/* Avatar */}
                <div
                  className="absolute rounded-full overflow-hidden"
                  style={{
                    left: "40px",
                    top: "40px",
                    width: "76px",
                    height: "76px",
                  }}
                >
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Name */}
                <h3
                  className="text-dark font-manrope text-[24px] font-semibold leading-[1.417em] absolute"
                  style={{
                    left: "132px",
                    top: "44px",
                    width: "165px",
                    height: "33px",
                  }}
                >
                  {testimonial.name}
                </h3>

                {/* Role */}
                <p
                  className="text-gray font-inter text-[16px] leading-[1.625em] absolute"
                  style={{
                    left: "132px",
                    top: "81px",
                    width: "66px",
                    height: "20px",
                  }}
                >
                  {testimonial.role}
                </p>

                {/* Star Rating */}
                <div
                  className="absolute flex gap-[3px]"
                  style={{
                    left: index === 1 ? "482px" : "562px",
                    top: "47px",
                  }}
                >
                  {[...Array(5)].map((_, starIndex) => (
                    <div key={starIndex} className="w-4 h-4">
                      <svg
                        className={`w-full h-full ${
                          starIndex < testimonial.rating
                            ? "text-orange"
                            : "text-gray-300"
                        }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                  ))}
                </div>

                {/* Quote Text */}
                <p
                  className="text-dark-light font-inter text-[20px] font-medium leading-[1.75em] absolute"
                  style={{
                    left: "40px",
                    top: "141px",
                    width: index === 1 ? "490px" : "574px",
                    height: index === 2 ? "129px" : "94px",
                  }}
                >
                  "{testimonial.quote}"
                </p>

                {/* Quote Icon */}
                <div
                  className="absolute bg-white border-4 border-white rounded-full flex items-center justify-center"
                  style={{
                    right: index === 1 ? "282px" : "243px",
                    bottom: index === 1 ? "48px" : "83px",
                    width: "78px",
                    height: "78px",
                  }}
                >
                  <svg
                    className="w-8 h-8 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Dots */}
        <div
          className="absolute flex gap-4 lg:gap-[46px]"
          style={{
            left: "50%",
            transform: "translateX(-50%)",
            bottom: "8.8%",
          }}
        >
          <div className="w-4 h-4 bg-primary border border-primary rounded-[8px]"></div>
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

export default About;
