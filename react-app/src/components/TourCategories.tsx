import React, { useState } from "react";
import SearchForm from "./SearchForm";
import tourCategoriesBg from "../assets/images/tour-categories-bg-5527e6.jpg";

const TourCategories: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const categories = [
    {
      id: 1,
      name: "Wildlife",
      image: "/images/category-wildlife-6aec32.jpg",
      link: "See More",
    },
    {
      id: 2,
      name: "Walking",
      image: "/images/category-walking-23a30b.jpg",
      link: "See More",
    },
    {
      id: 3,
      name: "Cruises",
      image: "/images/category-cruises-5d2f48.jpg",
      link: "See More",
    },
    {
      id: 4,
      name: "Hiking",
      image: "/images/category-hiking-4a982a.jpg",
      link: "See More",
    },
    {
      id: 5,
      name: "Airbirds",
      image: "/images/category-airbirds-182926.jpg",
      link: "See More",
    },
  ];

  const itemsPerSlide = 5;
  const totalSlides = Math.ceil(categories.length / itemsPerSlide);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const getCurrentCategories = () => {
    const start = currentSlide * itemsPerSlide;
    return categories.slice(start, start + itemsPerSlide);
  };

  return (
    <div className="relative">
      {/* Search Form Overlay */}
      <SearchForm />

      {/* Section Headers - Outside background */}
      <div
        className="relative z-50 text-center"
        style={{ paddingTop: "100px" }}
      >
        {/* Wonderful Place For You */}
        <p
          className="font-montez"
          style={{
            fontSize: "40px",
            lineHeight: "40px",
            fontWeight: "400",
            color: "#113D48",
          }}
        >
          Wonderful Place For You
        </p>

        {/* Tour Categories */}
        <h2
          className="font-manrope font-bold"
          style={{
            fontSize: "48px",
            color: "#113D48",
          }}
        >
          Tour Categories
        </h2>
      </div>

      {/* Background Section */}
      <section
        className="relative"
        style={{
          width: "1920px",
          height: "auto",
          backgroundImage: `url(${tourCategoriesBg})`,
          backgroundSize: "100% 100%",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          margin: "0 auto",
        }}
      >
        <div className="mx-auto" style={{ width: "1774px" }}>
          {/* Categories Grid */}
          <div className="relative" style={{ marginTop: "80px" }}>
            <div
              className="flex justify-between items-start"
              style={{ gap: "35px" }}
            >
              {getCurrentCategories().map((category, index) => (
                <div key={category.id} className="group cursor-pointer">
                  {/* Category Image Container */}
                  <div
                    className="relative overflow-hidden mb-6"
                    style={{
                      borderRadius: "24px",
                      width:
                        index === 0
                          ? "341.95px"
                          : index === 1
                          ? "325.12px"
                          : index === 2
                          ? "306.8px"
                          : index === 3
                          ? "325.07px"
                          : "342.3px",
                      height:
                        index === 0
                          ? "339.39px"
                          : index === 1
                          ? "324.2px"
                          : index === 2
                          ? "305.82px"
                          : index === 3
                          ? "323.23px"
                          : "342.31px",
                    }}
                  >
                    <div
                      className="w-full h-full bg-cover bg-center bg-no-repeat transition-transform duration-300 group-hover:scale-105"
                      style={{
                        backgroundImage: `url(${category.image})`,
                        borderRadius: "24px",
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    </div>
                  </div>

                  {/* Category Info */}
                  <div className="text-center">
                    <h3
                      className="text-dark font-manrope font-semibold mb-4"
                      style={{
                        fontSize: "24px",
                        lineHeight: "1.417em",
                        color: "#113D48",
                      }}
                    >
                      {category.name}
                    </h3>
                    <a
                      href={`/category/${category.name.toLowerCase()}`}
                      className="text-gray font-inter font-semibold hover:text-primary transition-colors uppercase tracking-wide"
                      style={{
                        fontSize: "14px",
                        lineHeight: "1.857em",
                        color: "#6E7070",
                      }}
                    >
                      {category.link}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Slide Indicators - positioned at y:428.13 */}
            <div
              className="flex justify-center items-center"
              style={{
                marginTop: "48.13px",
                gap: "46px",
                width: "250px",
                height: "20px",
                margin: "48.13px auto 0",
              }}
            >
              {Array.from({ length: 5 }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`transition-colors border rounded-lg ${
                    index === currentSlide
                      ? "bg-primary border-primary"
                      : "bg-transparent border-dark"
                  }`}
                  style={{
                    width: "16px",
                    height: "16px",
                    borderWidth: "1px",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TourCategories;
