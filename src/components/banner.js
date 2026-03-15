import React from "react";
import Button from "./button";

const Banner = () => {
  return (
    <>
      <div className="container-page py-10 bg-[#F6F8FB]">
        <div className="flex items-center justify-between gap-8 lg:gap-16 flex-col-reverse md:flex-row">
          <div className="flex flex-col items-start gap-[40px] w-full md:w-1/2">
            {/* text */}
            <div className="flex flex-col items-start gap-[24px] self-stretch">
              <h2 className="text-[#0C0C0C] text-2xl md:text-3xl font-bold leading-[1.3] max-w-[515px]">
                DPD delivery already available!
              </h2>
              <p className="text-[#0C0C0C] text-base font-normal leading-[24px] max-w-[408px]">
                Choose DPD for speed, ease and convenience. Track your parcel in
                real time. This will help you plan your work while waiting for
                the parcel.
              </p>
            </div>
            {/* button */}
            <Button label="Show more" />
          </div>
          <div className="w-full md:w-1/2 h-[200px] md:h-[329px] bg-[url('/images/banner.png')] bg-center bg-cover bg-no-repeat rounded-lg"></div>
        </div>
      </div>
    </>
  );
};

export default Banner;
