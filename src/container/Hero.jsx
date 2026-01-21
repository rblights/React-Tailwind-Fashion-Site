import React from 'react';
import { images } from '../constants';
import { SubHeading } from '../components';

const Hero = () => (
  <div 
    className="bg-black min-h-screen flex flex-col lg:flex-row items-center justify-between px-6 py-12 md:px-20 lg:py-20" 
    id="home"
  >
    {/* Text Content */}
    <div className="flex-1 flex flex-col items-center justify-center">
      <SubHeading title="Chase your Fantasies" />
      
      <h1 className="font-serif text-[#DCCA87] uppercase tracking-wider leading-[1.2] text-5xl md:text-7xl lg:text-[90px] font-bold">
        The Key to <br /> Fashion Design
      </h1>
      
      <p className="font-sans text-white my-8 text-base leading-relaxed max-w-[450px]">
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Adipisci laborum totam autem sapiente ab quaerat alias quibusdam enim incidunt minima placeat non.
      </p> 
      
      <button 
        type="button"
        className="bg-[#DCCA87] text-black font-bold py-2 px-6 rounded-sm hover:bg-white transition-all duration-300"
      >
        Explore Fantasies
      </button>
    </div>

    {/* Image Content */}
    <div className="flex-1 flex justify-center items-center mt-12 lg:mt-0 lg:ml-8 w-full">
      <img 
        src={images.welcome} 
        alt="Hero img" 
        className="w-[80%] lg:w-[90%] object-contain"
      />
    </div>
  </div>
);

export default Hero;