import React from 'react';
import Title from "@/components/title";

const Categories = () => {
  const categoriesList = [
    {
      id: 1,
      image: "/images/Photovoltaics.png",
      name: "Photovoltaics",
    },
    {
      id: 2,
      image: "/images/Electronics.png",
      name: "Electronics",
    },
    {
      id: 3,
      image: "/images/Light_Sources.png",
      name: "Light Sources",
    },
    {
      id: 4,
      image: "/images/Ventilation.png",
      name: "Ventilation and Heating",
    },
  ];

  return (
    <>
      <div className="container-page section-spacing">
        <Title
          title="Recommended Categories"
          linkText="Show all categories"
        />
        <div className="grid-responsive">
          {categoriesList.map((product) => (
            <div key={product.id} className="flex w-full flex-col card-hover rounded-lg overflow-hidden cursor-pointer">
              <div
                className="w-full aspect-square rounded-t-[8px] bg-gray-200 bg-center bg-cover"
                style={{
                  backgroundImage: `url(${product.image})`,
                }}
              ></div>
              <div className="flex p-6 items-center justify-center rounded-b-[8px] bg-[#1071FF]">
                <h5 className="text-white text-center text-[20px] font-bold leading-[26px]">
                  {product.name}
                </h5>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Categories;