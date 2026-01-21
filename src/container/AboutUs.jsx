import React from 'react';
import { images } from '../constants';

const AboutUs = () => (
  <div 
    className="relative min-h-screen flex justify-center items-center py-16 px-4 md:px-20 bg-cover bg-center" 
    id="about"
    style={{ backgroundImage: "url('/path-to-your-bg.png')" }} // Equivalent to app__bg
  >
    {/* Background Overlay Image (The "G") */}
    <div className="absolute inset-0 flex justify-center items-center z-0">
      <img 
        src={images.G} 
        alt="g letter" 
        className="w-[390px] h-[450px] max-sm:w-[80%] max-sm:h-[320px] object-contain opacity-15"
      />
    </div>

    {/* Content Container */}
    <div className="bg-golden flex flex-col lg:flex-row justify-center items-center w-full z-[2]">
      
      {/* About Section */}
      <div className="flex-1 flex flex-col justify-end items-end text-right">
        <h1 className="m-8 font-serif text-white text-5xl md:text-6xl">About Us</h1>
        <img src={images.logoBlackWhite} alt="about_logo" className="w-11 m-8" />
        <p className="m-8 2xl:my-16 text-black font-sans leading-7">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Fugit eaque numquam ipsum aspernatur distinctio sequi deserunt quas temporibus eius dolorem officiis voluptates ad corrupti nam, quidem adipisci laboriosam cupiditate assumenda?
        </p> 
        <button type="button" className="m-8 bg-white text-black py-2 px-6 font-bold hover:bg-black hover:text-white transition-all">Know More</button>
      </div>

      {/* Mannequin Image */}
      <div className="my-16 lg:mx-16 flex justify-center items-center">
        <img 
          src={images.mannequin} 
          alt="about_mannequin" 
          className="h-[910px] 2xl:h-[1110px]"
        />
      </div>

      {/* History Section */}
      <div className="flex-1 flex flex-col justify-start items-start text-left">
        <h1 className="m-8 font-serif text-white text-5xl md:text-6xl">Our History</h1>
        <img src={images.logoBlackWhite} alt="about_logo" className="w-11 m-8 rotate-180" />
        <p className="m-8 2xl:my-16 text-black font-sans leading-7">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Fugit eaque numquam ipsum aspernatur distinctio sequi deserunt quas temporibus eius dolorem officiis voluptates ad corrupti nam, quidem adipisci laboriosam cupiditate assumenda?
        </p> 
        <button type="button" className="m-8 bg-white text-black py-2 px-6 font-bold hover:bg-black hover:text-white transition-all">Know More</button>
      </div>

    </div>
  </div>
);

export default AboutUs;