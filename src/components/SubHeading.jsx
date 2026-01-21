import React from 'react';
import { images } from '../constants'; // Still needed for the image source

const SubHeading = ({ title }) => (
    // Added text-center here to center the p and img children
    <div className="mb-4 text-center"> 
        <p className="font-cormorant text-xl md:text-2xl font-semibold text-gray-700 dark:text-gray-300">
            {title}
        </p>
        <img 
            src={images.logoColor} 
            alt="vine_image" 
            className="block w-16 h-auto mt-1 object-contain mx-auto" 
        />
    </div>
);

export default SubHeading;