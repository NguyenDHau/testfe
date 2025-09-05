import React from "react";

const SearchForm: React.FC = () => {
  return (
    <section
      className="absolute left-1/2 transform -translate-x-1/2 z-30"
      style={{ top: "-55px" }}
    >
      <div className="flex justify-center">
        {/* Search Form Container - Background+Border+Shadow */}
        <div
          className="bg-white rounded-2xl shadow-lg border-2 border-primary"
          style={{
            width: "1320px",
            height: "110px",
            margin: "0 auto",
            boxShadow: "0px 20px 20px 0px rgba(204, 204, 204, 0.25)",
          }}
        >
          {/* Form Container */}
          <div
            className="flex items-center"
            style={{
              padding: "27px 34px",
              height: "56px",
              marginTop: "27px",
            }}
          >
            {/* Destination Field */}
            <div
              className="relative flex items-center bg-white"
              style={{
                width: "248.58px",
                height: "41px",
                borderRight: "1px solid #E1E4E5",
                borderRadius: "4px 0px 0px 4px",
              }}
            >
              {/* Location Icon */}
              <div
                className="flex items-center justify-center"
                style={{
                  width: "20px",
                  height: "20px",
                  marginLeft: "10px",
                  marginRight: "8px",
                }}
              >
                <svg
                  style={{ width: "16px", height: "20px" }}
                  fill="#1CA8CB"
                  viewBox="0 0 16 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M8 0C3.58 0 0 3.58 0 8c0 5.25 8 12 8 12s8-6.75 8-12c0-4.42-3.58-8-8-8zm0 11c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>

              {/* Input Container */}
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="Destination"
                  className="w-full bg-transparent border-none outline-none text-gray font-inter"
                  style={{
                    fontSize: "16px",
                    lineHeight: "1.21em",
                    color: "#6E7070",
                    paddingRight: "20px",
                  }}
                />

                {/* Dropdown Arrow */}
                <div
                  className="absolute right-2 top-1/2 transform -translate-y-1/2"
                  style={{
                    width: "10px",
                    height: "6px",
                  }}
                >
                  <div
                    style={{
                      width: "10px",
                      height: "6px",
                      backgroundColor: "rgba(0, 0, 0, 0.8)",
                      clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Activity Field */}
            <div
              className="relative flex items-center bg-white"
              style={{
                width: "248.58px",
                height: "41px",
                borderRight: "1px solid #E1E4E5",
              }}
            >
              {/* Activity Icon */}
              <div
                className="flex items-center justify-center"
                style={{
                  width: "20px",
                  height: "20px",
                  marginLeft: "10px",
                  marginRight: "8px",
                }}
              >
                <svg
                  style={{ width: "20px", height: "12.46px" }}
                  fill="#1CA8CB"
                  viewBox="0 0 20 12"
                >
                  <path d="M19 5H13V1a1 1 0 00-1-1H8a1 1 0 00-1 1v4H1a1 1 0 000 2h6v4a1 1 0 001 1h4a1 1 0 001-1V7h6a1 1 0 000-2z" />
                </svg>
              </div>

              {/* Input Container */}
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="Activity"
                  className="w-full bg-transparent border-none outline-none text-gray font-inter"
                  style={{
                    fontSize: "16px",
                    lineHeight: "1.21em",
                    color: "#6E7070",
                    paddingRight: "20px",
                  }}
                />

                {/* Dropdown Arrow */}
                <div
                  className="absolute right-2 top-1/2 transform -translate-y-1/2"
                  style={{
                    width: "10px",
                    height: "6px",
                  }}
                >
                  <div
                    style={{
                      width: "10px",
                      height: "6px",
                      backgroundColor: "rgba(0, 0, 0, 0.8)",
                      clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Duration Field */}
            <div
              className="relative flex items-center bg-white"
              style={{
                width: "248.58px",
                height: "41px",
                borderRight: "1px solid #E1E4E5",
              }}
            >
              {/* Calendar Icon */}
              <div
                className="flex items-center justify-center"
                style={{
                  width: "20px",
                  height: "20px",
                  marginLeft: "10px",
                  marginRight: "8px",
                }}
              >
                <svg
                  style={{ width: "19.5px", height: "19.5px" }}
                  fill="#1CA8CB"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>

              {/* Input Container */}
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="0 Days - 6 Days"
                  className="w-full bg-transparent border-none outline-none text-gray font-inter"
                  style={{
                    fontSize: "16px",
                    lineHeight: "1.21em",
                    color: "#6E7070",
                    paddingRight: "20px",
                  }}
                />

                {/* Dropdown Arrow */}
                <div
                  className="absolute right-2 top-1/2 transform -translate-y-1/2"
                  style={{
                    width: "10px",
                    height: "6px",
                  }}
                >
                  <div
                    style={{
                      width: "10px",
                      height: "6px",
                      backgroundColor: "rgba(0, 0, 0, 0.8)",
                      clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Price Field */}
            <div
              className="relative flex items-center bg-white"
              style={{
                width: "248.58px",
                height: "41px",
              }}
            >
              {/* Dollar Icon */}
              <div
                className="flex items-center justify-center"
                style={{
                  width: "20px",
                  height: "20px",
                  marginLeft: "10px",
                  marginRight: "8px",
                }}
              >
                <svg
                  style={{ width: "18.33px", height: "18.33px" }}
                  fill="#1CA8CB"
                  viewBox="0 0 20 20"
                >
                  <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8.433 7.418 8.433 7.418zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433 1.165.433 1.165-.155.103-.346.196-.567.267z" />
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>

              {/* Input Container */}
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="$200 - $580"
                  className="w-full bg-transparent border-none outline-none text-gray font-inter"
                  style={{
                    fontSize: "16px",
                    lineHeight: "1.21em",
                    color: "#6E7070",
                    paddingRight: "20px",
                  }}
                />

                {/* Dropdown Arrow */}
                <div
                  className="absolute right-2 top-1/2 transform -translate-y-1/2"
                  style={{
                    width: "10px",
                    height: "6px",
                  }}
                >
                  <div
                    style={{
                      width: "10px",
                      height: "6px",
                      backgroundColor: "rgba(0, 0, 0, 0.8)",
                      clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Search Button */}
            <button
              className="bg-primary text-white font-inter font-medium rounded-full ml-4 hover:opacity-90 transition-opacity"
              style={{
                width: "157.72px",
                height: "56px",
                fontSize: "16px",
                lineHeight: "1em",
              }}
            >
              Search
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SearchForm;
