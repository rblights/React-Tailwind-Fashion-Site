import React from 'react';
import { images } from '../constants';
import { SubHeading } from '../components';

const Chef = () => (
  <div className="bg-black bg-fixed flex flex-col md:flex-row items-center justify-between px-8 py-16 md:px-24 md:py-32" id="designer">
    
    {/* Image Section: Reversed on desktop using flex-row-reverse logic */}
    <div className="flex-1 w-full flex justify-center items-center md:mr-20 mb-12 md:mb-0">
      <img src={images.designer} alt="designer" className="w-5/6 md:w-full h-auto" />
    </div>

    {/* Info Section */}
    <div className="flex-1 w-full flex flex-col justify-center">
      <SubHeading title="Designer's Word" />
      <h1 className="font-serif text-golden text-5xl md:text-7xl leading-tight mb-8">
        What We Believe In
      </h1>

      <div className="flex flex-col w-full mt-10 md:mt-20">
        <div className="flex justify-start items-end mb-4">
          <img src={images.quote} alt="quote" className="w-[47px] h-[40px] mr-4 mb-4" />
          <p className="font-sans text-gray-300 italic">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio voluptatum quas suscipit.
          </p>
        </div>
        <p className="font-sans text-gray-300">
          Aperiam incidunt ea. Eos nam cumque accusantium porro, soluta, provident, corporis id repudiandae sit ut mollitia fugiat incidunt.
        </p>
      </div>

      <div className="w-full mt-12">
        <p className="font-serif font-normal text-3xl md:text-4xl tracking-widest uppercase text-golden">
          Daisy
        </p>
        <p className="font-sans text-gray-300 mb-8">Designer & Founder</p>
      </div>
    </div>
  </div>
);

export default Chef;