import React from "react";

const Statistics: React.FC = () => {
  const stats = [
    {
      id: 1,
      number: "12",
      label: "Years Experience",
      position: { x: 324, y: 100 },
    },
    {
      id: 2,
      number: "97%",
      label: "Retention Rate",
      position: { x: 660, y: -58 },
    },
    {
      id: 3,
      number: "8k",
      label: "Tour Completed",
      position: { x: 996, y: 100 },
    },
    {
      id: 4,
      number: "19k",
      label: "Happy Travellers",
      position: { x: 1332, y: -58 },
    },
  ];

  return (
    <section
      className="relative bg-white mt-[200px]"
      style={{
        width: "1920px",
        height: "400px",
      }}
    >
      {/* Background Shapes */}
      <div
        className="absolute"
        style={{
          left: "57.59px",
          top: "200px",
          width: "56px",
          height: "78px",
          backgroundImage: "url('/images/shape-2-56586a.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      ></div>

      <div
        className="absolute"
        style={{
          left: "57.59px",
          top: "350px",
          width: "177px",
          height: "111px",
          backgroundImage: "url('/images/shape-6-56586a.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      ></div>

      <div
        className="absolute"
        style={{
          right: "96px",
          top: "50px",
          width: "52px",
          height: "60px",
          backgroundImage: "url('/images/shape-5-56586a.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      ></div>

      {/* Statistics Circles */}
      {stats.map((stat) => (
        <div
          key={stat.id}
          className="absolute"
          style={{
            left: `${stat.position.x}px`,
            top: `${stat.position.y}px`,
            width: "264px",
            height: "264px",
          }}
        >
          {/* Main Circle */}
          <div
            className="relative w-full h-full bg-light-blue rounded-full flex flex-col items-center justify-center"
            style={{
              backgroundColor: "#E9F6F9",
            }}
          >
            {/* Number */}
            <div className="text-dark font-manrope text-[48px] font-bold leading-[1em] text-center mb-[15px]">
              {stat.number}
            </div>

            {/* Label */}
            <div className="text-dark font-manrope text-[24px] font-medium leading-[1.5em] text-center px-4">
              {stat.label}
            </div>

            {/* Progress Border */}
            <div
              className="absolute inset-[-24px] rounded-full border border-primary"
              style={{
                width: "312px",
                height: "312px",
                borderColor: "#1CA8CB",
                borderWidth: "1px",
              }}
            >
              {/* Progress Dots */}
              <div
                className="absolute bg-primary rounded-[5px]"
                style={{
                  width: "10px",
                  height: "10px",
                  backgroundColor: "#1CA8CB",
                  left: "279.31px",
                  top: "239px",
                }}
              ></div>
              <div
                className="absolute bg-primary rounded-[5px]"
                style={{
                  width: "10px",
                  height: "10px",
                  backgroundColor: "#1CA8CB",
                  left: "279.31px",
                  top: "249px",
                }}
              ></div>

              {/* Progress Overlay */}
              <div
                className="absolute rounded-[12px]"
                style={{
                  width: "24px",
                  height: "24px",
                  backgroundColor: "rgba(28, 168, 203, 0.2)",
                  left: "272px",
                  top: "232px",
                }}
              ></div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Statistics;
