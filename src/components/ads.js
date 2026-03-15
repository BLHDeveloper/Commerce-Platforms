import React from "react";

const Ads = () => {
  const categoriesList = [
    {
      id: 1,
      image: "/images/Ads4.jpg",
      title: "New tool kits!",
    },
    {
      id: 2,
      image: "/images/Ads2.png",
      title: "New rules for wind farms!",
    },
    {
      id: 3,
      image: "/images/Ads3.png",
      title: "New iPhone now available!",
    },
  ];

  return (
    <>
      <div className="container-page section-spacing">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categoriesList.map((product) => (
            <div
              key={product.id}
              className="flex items-center rounded-[8px] card-hover overflow-hidden cursor-pointer"
            >
              <div className="flex flex-col justify-center items-start gap-2.5 px-6 py-10 rounded-l-[8px] bg-[#FF7E27] min-w-[40%]">
                <h5 className="flex flex-col justify-center text-white text-[20px] font-bold leading-[26px]">
                  {product.title}
                </h5>
              </div>
              <div
                className="w-full h-[234px] rounded-r-[8px] bg-gray-200 bg-center bg-cover"
                style={{
                  backgroundImage: `url(${product.image})`,
                }}
              ></div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Ads;
