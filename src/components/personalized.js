import React from 'react';
import Button from './button';

const Personalized = () => {
    return (
      <>
        <div className="container-page section-spacing">
          <div className="flex items-stretch gap-5 flex-col md:flex-row">
            <div className="rounded-[8px] bg-[url('/images/personalized.png')] bg-gray-200 bg-center bg-cover w-full md:w-1/2 min-h-[250px] md:min-h-[350px]"></div>
            <div className="flex p-8 md:p-12 lg:p-16 flex-col items-start gap-2 rounded-[8px] bg-[#1071FF] w-full md:w-1/2 justify-center">
              <div className="flex flex-col items-start gap-8">
                <div className="flex flex-col items-start gap-4">
                  <h3 className="text-white text-[22px] md:text-[28px] font-bold leading-[1.3] max-w-[451px]">
                    Buy this bundle and save $100!
                  </h3>
                  <p className="text-white text-[16px] md:text-[20px] font-normal leading-[1.7] max-w-[344px]">
                    Longer sentence, for just two lines and it could be very very
                    long
                  </p>
                </div>
                {/* button */}
                <Button label="Buy this bundle" variant="secondary" />
              </div>
            </div>
          </div>
        </div>
      </>
    );
};

export default Personalized;