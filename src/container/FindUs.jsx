import React from 'react';
import { images } from '../constants';
import { SubHeading } from '../components';

const FindUs = () => (
  <div 
    className="bg-black flex flex-col lg:flex-row items-center justify-between px-6 py-12 md:px-20 md:py-32 min-h-screen" 
    id="contact"
  >
    {/* Info Section */}
    <div className="flex-1 w-full flex flex-col items-center justify-center">
      <SubHeading title="Contact" />
      
      <h1 className="font-cormorant text-golden text-5xl md:text-7xl lg:text-8xl leading-tight mb-12">
        Find Us
      </h1>

      <div className="mb-8">
        <p className="font-base text-gray-300 text-base leading-relaxed">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium quo, blanditiis enim aperiam.
        </p>
        
        <p className="font-cormorant text-golden text-2xl font-bold my-8 capitalize">
          Opening Hours
        </p>
        
        <p className="font-base text-white text-base">Mon - Fri: 10:00 am - 02:00 am</p>
        <p className="font-base text-white text-base mt-2">Sat - Sun: 10:00 am - 03:00 am</p>
      </div>

      <button 
        type="button" 
        className="bg-golden text-black font-cormorant font-bold py-2 px-6 rounded-sm hover:bg-white transition-all duration-300"
      >
        Visit Us
      </button>
    </div>

    {/* Image Section */}
    <div className="flex-1 w-full flex justify-center items-center mt-12 lg:mt-0 lg:ml-8">
      <img 
        src={images.findus} 
        alt="findus" 
        className="w-full md:w-[80%] lg:w-full object-contain"
      />
    </div>
  </div>
);

export default FindUs;