import React from "react";

const NewsArticles: React.FC = () => {
  const articles = [
    {
      id: 1,
      image: "/images/blog-1-4-745f8b.jpg",
      date: "Jul 10, 2024",
      readTime: "3 min read",
      title: "Enrich Your Mind Envision Your Future Education for Success",
    },
    {
      id: 2,
      image: "/images/blog-1-3-745f8b.jpg",
      date: "Jul 10, 2024",
      readTime: "3 min read",
      title: "Exploring The Green Spaces Of Realar Residence Harmony with",
    },
    {
      id: 3,
      image: "/images/blog-1-1-745f8b.jpg",
      date: "Jul 09, 2024",
      readTime: "3 min read",
      title: "Living sustainability: A day in the life atrealar residence",
    },
  ];

  return (
    <section
      className="relative py-0 bg-light-blue overflow-hidden"
      style={{
        width: "1920px",
        height: "952px",
        margin: "0 auto",
      }}
    >
      <div className="relative z-10 h-full">
        {/* Background Decorative Shapes */}
        <div
          className="absolute"
          style={{
            left: "38px",
            top: "714px",
            width: "35px",
            height: "47px",
            backgroundImage: "url('/images/news-shape-3-56586a.png')",
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
          }}
        ></div>

        <div
          className="absolute"
          style={{
            left: "38px",
            top: "826px",
            width: "56px",
            height: "78px",
            backgroundImage: "url('/images/news-shape-2-56586a.png')",
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
          }}
        ></div>

        <div
          className="absolute"
          style={{
            left: "134px",
            top: "815px",
            width: "15px",
            height: "21px",
            backgroundImage: "url('/images/news-shape-1-56586a.png')",
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
          }}
        ></div>

        {/* Section Headers */}
        <div className="relative">
          {/* Subtitle */}
          <p
            className="text-dark font-montez text-[40px] leading-[1em] absolute"
            style={{
              left: "300px",
              top: "120px",
              height: "40px",
            }}
          >
            About Us Restaurant
          </p>

          {/* Main Title */}
          <h2
            className="text-dark font-manrope text-[48px] font-bold leading-[1.327em] absolute"
            style={{
              left: "300px",
              top: "155px",
              width: "642px",
              height: "65px",
            }}
          >
            News & Articles From Tourm
          </h2>

          {/* See More Articles Button */}
          <div
            className="absolute border border-dark rounded-[48px] flex items-center justify-center cursor-pointer hover:bg-dark hover:text-white transition-colors duration-300 group"
            style={{
              left: "1402px",
              top: "166px",
              width: "218px",
              height: "56px",
            }}
          >
            <span className="text-dark group-hover:text-white font-inter text-[16px] uppercase mr-2">
              see more articles
            </span>
            <div className="w-6 h-6 flex items-center justify-center">
              <svg
                className="w-4 h-4 text-dark group-hover:text-white"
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
            </div>
          </div>
        </div>

        {/* Articles Container */}
        <div
          className="absolute w-full px-4"
          style={{
            top: "25.6%",
            left: "0",
            right: "0",
          }}
        >
          {/* Desktop Layout */}
          <div className="hidden lg:flex gap-[24px] justify-center max-w-[1344px] mx-auto">
            {articles.map((article, index) => (
              <div
                key={article.id}
                className="relative"
                style={{
                  width: "424px",
                  height: "563px",
                  marginLeft: index === 0 ? "12px" : "0",
                }}
              >
                {/* Article Image */}
                <div
                  className="relative overflow-hidden rounded-[16px]"
                  style={{
                    width: "424px",
                    height: "350px",
                  }}
                >
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Article Content - No background, directly on light-blue */}
                <div className="mt-8">
                  {/* Date and Read Time */}
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-gray font-inter text-[14px] uppercase">
                      {article.date}
                    </span>
                    <div className="w-px h-[10px] bg-gray-400"></div>
                    <span className="text-gray font-inter text-[14px] uppercase">
                      {article.readTime}
                    </span>
                  </div>

                  {/* Article Title */}
                  <h3 className="text-dark font-manrope text-[24px] font-semibold leading-[1.417em] mb-6">
                    {article.title}
                  </h3>

                  {/* Read More Button */}
                  <div className="border border-dark rounded-[48px] inline-flex items-center justify-center cursor-pointer hover:bg-dark hover:text-white transition-colors duration-300 group px-6 py-3">
                    <span className="text-dark group-hover:text-white font-inter text-[16px] uppercase mr-2">
                      Read More
                    </span>
                    <div className="w-4 h-4 flex items-center justify-center">
                      <svg
                        className="w-3 h-3 text-dark group-hover:text-white"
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
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile/Tablet Layout */}
          <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {articles.map((article) => (
              <div key={article.id} className="relative">
                {/* Article Image */}
                <div className="relative overflow-hidden rounded-[16px] w-full h-64">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Article Content - No background */}
                <div className="mt-4">
                  {/* Date and Read Time */}
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-gray font-inter text-[12px] uppercase">
                      {article.date}
                    </span>
                    <div className="w-px h-[10px] bg-gray-400"></div>
                    <span className="text-gray font-inter text-[12px] uppercase">
                      {article.readTime}
                    </span>
                  </div>

                  {/* Article Title */}
                  <h3 className="text-dark font-manrope text-[18px] font-semibold leading-[1.417em] mb-4">
                    {article.title}
                  </h3>

                  {/* Read More Button */}
                  <div className="border border-dark rounded-[48px] inline-flex items-center justify-center cursor-pointer hover:bg-dark hover:text-white transition-colors duration-300 group px-4 py-2">
                    <span className="text-dark group-hover:text-white font-inter text-[14px] uppercase mr-2">
                      Read More
                    </span>
                    <div className="w-3 h-3 flex items-center justify-center">
                      <svg
                        className="w-2 h-2 text-dark group-hover:text-white"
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

export default NewsArticles;
