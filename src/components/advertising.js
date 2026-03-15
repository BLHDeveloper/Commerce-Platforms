import React from 'react';
import Button from './button';

const Advertising = () => {
    return (
      <div className="flex w-full flex-col justify-center items-start container-page py-6 bg-[#2580FF] section-spacing">
        <div className="flex items-center justify-between w-full flex-wrap gap-6 lg:gap-10">
          {/* image+texts */}
          <div className="flex items-center gap-4 flex-wrap sm:flex-nowrap">
            <div className="flex items-center gap-6 md:gap-10">
              <div className="w-[80px] h-[100px] md:w-[113px] md:h-[140px] bg-[url('/images/image.png')] bg-center bg-cover bg-no-repeat shrink-0"></div>
              <div className="text-white text-[40px] md:text-[60px] lg:text-[80px] font-bold leading-[1]">
                -20%
              </div>
            </div>
            <h1 className="text-white text-[24px] md:text-[32px] lg:text-[46px] font-bold leading-[1.3] max-w-[515px]">
              on power tools
            </h1>
          </div>
          <Button label=" Check offer" variant="secondary"/>
        </div>
      </div>
    );
};

export default Advertising;