import React from "react";

const PlanTrip: React.FC = () => {
  return (
    <section
      className="pt-0 pb-20 bg-white relative overflow-hidden"
      style={{ height: "650px" }}
    >
      <div className="max-w-[1920px] mx-auto relative h-full">
        {/* Left side - 3 Images */}
        <div className="absolute left-[300px] top-0">
          {/* Image 1 - Large left */}
          <div className="absolute left-0 top-0 w-[312px] h-[630px]">
            <img
              src="/images/destination-1-4cafde.jpg"
              alt="About 1"
              className="w-full h-full object-cover"
              style={{ borderRadius: "156px 156px 0px 156px" }}
            />
          </div>

          {/* Image 2 - Top right */}
          <div className="absolute left-[336px] top-0 w-[312px] h-[315px]">
            <img
              src="/images/destination-2-1186de.jpg"
              alt="About 2"
              className="w-full h-full object-cover"
              style={{ borderRadius: "156px 156px 156px 0px" }}
            />
          </div>

          {/* Image 3 - Bottom right */}
          <div className="absolute left-[336px] top-[335px] w-[312px] h-[315px]">
            <img
              src="/images/destination-thailand-1a1bb6.jpg"
              alt="About 3"
              className="w-full h-full object-cover"
              style={{ borderRadius: "156px 0px 156px 156px" }}
            />
          </div>
        </div>

        {/* Center Content */}
        <div
          className="absolute left-[1004px] top-[36px]"
          style={{ width: "500px" }}
        >
          {/* Subtitle */}
          <p className="text-dark font-montez text-[40px] leading-[1em] mb-[10px]">
            Let's Go Together
          </p>

          {/* Main Title */}
          <h2
            className="text-dark font-manrope text-[48px] font-bold leading-[1.33em] mb-[31px]"
            style={{ width: "314px" }}
          >
            Plan Your Trip
            <br />
            With us
          </h2>

          {/* Description */}
          <p
            className="text-gray font-inter text-[18px] leading-[1.44em] mb-[43px]"
            style={{ width: "497px" }}
          >
            There are many variations of passages of available but the majority
            have suffered alteration in some form, by injected hum randomised
            words which don't look even slightly.
          </p>

          {/* Feature Boxes - Vertical Layout */}
          <div className="space-y-[16px] mb-[40px]">
            {/* Exclusive Trip */}
            <div className="flex items-start gap-[16px] w-[400px]">
              <div className="w-[72px] h-[72px] bg-primary rounded-[36px] flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-[32px] h-[33px]"
                  viewBox="0 0 32 33"
                  fill="none"
                >
                  <path
                    d="M18.67 3.17L29.33 15.83M24 8.5V8.5M8 3.17L2.67 21.83M20 15.17L8 3.17M18.67 23.83L29.33 15.83"
                    stroke="white"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-dark font-manrope text-[24px] font-semibold leading-[1.42em] mb-[12px]">
                  Exclusive Trip
                </h3>
                <p
                  className="text-gray font-inter text-[16px] leading-[1.75em]"
                  style={{ width: "294px" }}
                >
                  There are many variations of passages
                  <br />
                  of available but the majority.
                </p>
              </div>
            </div>

            {/* Professional Guide */}
            <div className="flex items-start gap-[16px] w-[400px]">
              <div className="w-[72px] h-[72px] bg-primary rounded-[36px] flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-[32px] h-[33px]"
                  viewBox="0 0 32 33"
                  fill="none"
                >
                  <path
                    d="M2.67 21.83L8 3.17M5.33 11.83H8M20 15.17L8 3.17M18.67 23.83L24 8.5M21.33 11.83H24M29.33 15.83L18.67 3.17"
                    stroke="white"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-dark font-manrope text-[24px] font-semibold leading-[1.42em] mb-[12px]">
                  Professional Guide
                </h3>
                <p
                  className="text-gray font-inter text-[16px] leading-[1.75em]"
                  style={{ width: "294px" }}
                >
                  There are many variations of passages
                  <br />
                  of available but the majority.
                </p>
              </div>
            </div>
          </div>

          {/* Learn More Button */}
          <button className="bg-dark text-white px-[35px] py-[21px] rounded-[48px] font-inter text-[16px] font-medium leading-[1.625em] hover:bg-opacity-90 transition-colors inline-flex items-center gap-[24px]">
            <span>Learn More</span>
            <svg className="w-[24px] h-[24px]" viewBox="0 0 24 24" fill="none">
              <path d="M9 5l7 7-7 7" stroke="white" strokeWidth="1" />
            </svg>
          </button>
        </div>

        {/* Right side - Person with luggage image */}
        <div className="absolute right-[100px] top-[50px] w-[400px] h-[500px] z-10">
          <img
            src="/images/destination-thailand-1a1bb6.jpg"
            alt="Travel person with luggage"
            className="w-full h-full object-cover rounded-[24px]"
          />
        </div>

        {/* Background Circle behind person */}
        <div className="absolute right-[50px] top-[100px] w-[396px] h-[396px] bg-light-blue rounded-full z-0"></div>

        {/* Statistics Circles */}
      </div>
    </section>
  );
};

export default PlanTrip;
