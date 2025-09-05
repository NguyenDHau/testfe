import React from "react";

const Gallery: React.FC = () => {
  const galleryImages = [
    {
      id: 1,
      image: "/images/gallery-1-50922e.jpg",
      position: { x: 221.42, y: 244.09 },
      width: 281.83,
      height: 264.34,
    },
    {
      id: 2,
      image: "/images/gallery-2-7e8f28.jpg",
      position: { x: 520.25, y: 149.67 },
      width: 281.83,
      height: 218.09,
    },
    {
      id: 3,
      image: "/images/gallery-3-7e8f28.jpg",
      position: { x: 520.25, y: 384.76 },
      width: 281.83,
      height: 218.09,
    },
    {
      id: 4,
      image: "/images/gallery-4-402a89.jpg",
      position: { x: 819.08, y: 148.68 },
      width: 281.83,
      height: 455.17,
    },
    {
      id: 5,
      image: "/images/gallery-5-14df96.jpg",
      position: { x: 1117.91, y: 149.37 },
      width: 281.83,
      height: 218.39,
    },
    {
      id: 6,
      image: "/images/gallery-6-14df96.jpg",
      position: { x: 1117.91, y: 384.76 },
      width: 281.83,
      height: 218.39,
    },
    {
      id: 7,
      image: "/images/gallery-7-50922e.jpg",
      position: { x: 1416.73, y: 244.09 },
      width: 281.83,
      height: 264.34,
    },
  ];

  return (
    <section
      className="relative bg-white"
      style={{
        width: "1920px",
        height: "604px",
        margin: "0 auto",
      }}
    >
      {/* Background Line */}
      <div
        className="absolute"
        style={{
          left: "1.91px",
          top: "-150.96px",
          width: "1918.09px",
          height: "859.14px",
          backgroundImage: "url('/images/gallery-line-56586a.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      ></div>

      {/* Background Shape */}
      <div
        className="absolute"
        style={{
          left: "57.59px",
          top: "181.15px",
          width: "85px",
          height: "52px",
          backgroundImage: "url('/images/gallery-shape-56586a.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      ></div>

      {/* Section Headers */}
      <div className="relative z-10">
        {/* Subtitle */}
        <p
          className="text-dark font-montez text-[40px] leading-[1em] text-center absolute"
          style={{
            left: "757.63px",
            top: "0px",
            width: "405.09px",
            height: "40px",
          }}
        >
          Make Your Tour More Pleasure
        </p>

        {/* Main Title */}
        <h2
          className="text-dark font-manrope text-[48px] font-bold leading-[1.33em] text-center absolute"
          style={{
            left: "790.05px",
            top: "35px",
            width: "340.22px",
            height: "65px",
          }}
        >
          Recent Gallery
        </h2>
      </div>

      {/* Gallery Images */}
      <div className="relative z-10">
        {galleryImages.map((item) => (
          <div
            key={item.id}
            className="absolute group cursor-pointer overflow-hidden"
            style={{
              left: `${item.position.x}px`,
              top: `${item.position.y}px`,
              width: `${item.width}px`,
              height: `${item.height}px`,
              borderRadius: "24px",
            }}
          >
            <img
              src={item.image}
              alt={`Gallery ${item.id}`}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              style={{ borderRadius: "24px" }}
            />

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 rounded-[24px]"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
