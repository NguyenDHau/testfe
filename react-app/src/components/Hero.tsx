import React, { useState } from "react";

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      image: "/images/hero-bg-1-57885e.jpg",
      title: "Explore beauty of the whole world",
      subtitle: "Get unforgettable pleasure with us",
    },
    {
      id: 2,
      image: "/images/hero-bg-2-57885e.jpg",
      title: "Discover amazing destinations",
      subtitle: "Create memories that last forever",
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background Images */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-black bg-opacity-50"></div>
          </div>
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            {/* Subtitle */}
            <p
              className="font-montez mb-4"
              style={{
                fontFamily: "Montez",
                fontStyle: "normal",
                fontWeight: "400",
                fontSize: "40px",
                lineHeight: "40px",
                display: "flex",
                alignItems: "center",
                color: "#FFFFFF",
              }}
            >
              {slides[currentSlide].subtitle}
            </p>

            {/* Main Title */}
            <h1 className="text-white font-manrope text-hero leading-tight mb-8">
              {slides[currentSlide].title}
            </h1>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="bg-primary text-white px-8 py-4 rounded-full font-inter font-medium hover:bg-opacity-90 transition-colors flex items-center justify-center space-x-2">
                <span>Explore Tours</span>
                <svg
                  className="w-5 h-5"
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

              <button className="border border-white text-white px-8 py-4 rounded-full font-inter font-medium hover:bg-white hover:text-dark transition-colors flex items-center justify-center space-x-2">
                <span>Our Services</span>
                <svg
                  className="w-5 h-5"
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
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="absolute right-8 top-1/2 transform -translate-y-1/2 flex flex-col items-center space-y-4">
          {/* Previous Button */}
          <button
            onClick={prevSlide}
            className="w-16 h-16 bg-white bg-opacity-20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-opacity-30 transition-colors"
          >
            <svg
              className="w-6 h-6 rotate-180"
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

          {/* Slide Indicators */}
          <div className="flex flex-col space-y-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-0.5 h-6 rounded-full transition-colors ${
                  index === currentSlide
                    ? "bg-primary"
                    : "bg-white bg-opacity-50"
                }`}
              />
            ))}
          </div>

          {/* Next Button */}
          <button
            onClick={nextSlide}
            className="w-16 h-16 bg-white bg-opacity-20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-opacity-30 transition-colors"
          >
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
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
