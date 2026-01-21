import React from 'react';
import SubHeading from './SubHeading'; // Assuming SubHeading is already styled or uses Tailwind

const Newsletter = () => (
    <div className="
      m-4 py-8 px-16 border border-amber-400 bg-black
      sm:py-8 sm:px-0 sm:border-none
    ">
        <div className="text-center">
            <SubHeading title="Newsletter" />
            <h1 className="
              text-5xl lg:text-6xl font-serif text-amber-400
              sm:text-3xl sm:leading-tight
            ">
                Subscribe to Our Newsletter
            </h1>
            <p className="text-white font-sans text-base">
                And Never Miss Latest Updates!
            </p>
        </div>
        <div className="
          mt-12 flex items-center justify-center
          md:flex-col md:w-full
        ">
            <input
                type="email"
                placeholder="Enter Your Email Address"
                className="
                    w-full md:max-w-xl border border-amber-400 rounded-md
                    text-base font-sans text-white mr-8 py-3 px-4 bg-black
                    2xl:text-2xl
                    md:mr-0 md:mb-8
                    focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent
                "
            />
            <button
                type="button"
                className="
                    bg-amber-400 text-black px-6 py-3 rounded-md font-semibold
                    hover:bg-amber-500 transition-colors duration-200
                    md:w-full md:max-w-xl
                "
            >
                Subscribe
            </button>
        </div>
    </div>
);

export default Newsletter;