import React from 'react';
import { HiOutlineMenuAlt4 } from 'react-icons/hi';
import { IoCloseOutline } from 'react-icons/io5';
import images from '../constants/images';

const Navbar = () => {
  const [toggleMenu, setToggleMenu] = React.useState(false);

  return (
    <nav className="relative w-full flex flex-col lg:flex-row items-center justify-between bg-black px-6 py-4">

      {/* Logo & Brand Section */}
      <div className="flex flex-col lg:flex-row items-center">
        <img src={images.logoColor} alt="app logo" className="w-24 lg:w-32 mb-2 lg:mb-0 lg:mr-4" />
        <h1 className="font-serif text-[#DCCA87] uppercase tracking-wider leading-[1.1] text-3xl md:text-5xl lg:text-[60px] font-bold text-center lg:text-left">
          Floral <span className="block lg:inline">Fantasies</span>
        </h1>
      </div>

      {/* Desktop Navbar Links - Hidden on Mobile */}
      <ul className="hidden lg:flex list-none flex-row">
        {['home', 'about', 'gallery', 'designer', 'contact'].map((item) => (
          <li key={`link-${item}`} className="mx-4 cursor-pointer text-base text-white hover:text-[#DCCA87] transition-colors duration-300 capitalize">
            <a href={`#${item}`}>{item}</a>
          </li>
        ))}
      </ul>

      {/* Login & Actions - Hidden on Mobile */}
      <div className="hidden lg:flex justify-end items-center">
        <a href="#login" className="text-white hover:text-[#DCCA87] transition-all duration-300">Log In</a>
        <div className="w-[1px] h-8 bg-gray-600 mx-4"></div>
        <a href="/" className="border border-[#DCCA87] text-[#DCCA87] font-bold py-2 px-4 rounded hover:bg-[#DCCA87] hover:text-black transition-all">
          Book Consultation
        </a>
      </div>

      {/* Mobile Menu Icon - PINNED TO TOP RIGHT */}
      <div className="absolute top-6 right-6 lg:hidden">
        <HiOutlineMenuAlt4
            color="#DCCA87"
            fontSize={32}
            onClick={() => setToggleMenu(true)}
            className="cursor-pointer"
        />

        {toggleMenu && (
          <div className="fixed top-0 left-0 w-full h-screen bg-black flex flex-col justify-center items-center z-50 transition-all duration-500">
            <IoCloseOutline
              fontSize={40}
              className="absolute top-6 right-6 cursor-pointer text-[#DCCA87]"
              onClick={() => setToggleMenu(false)}
            />
            <ul className="list-none">
              {['home', 'about', 'gallery', 'designer', 'contact'].map((item) => (
                <li key={item} className="m-8 cursor-pointer text-3xl text-center text-[#DCCA87] hover:text-white transition-colors">
                  <a href={`#${item}`} onClick={() => setToggleMenu(false)}>{item}</a>
                </li>
              ))}
            </ul>

            {/* Login & Booking Buttons for Mobile Menu - NEW ADDITION */}
            <div className="flex flex-col items-center mt-12"> {/* Added margin-top for spacing */}
              <a
                href="#login"
                className="mb-6 text-2xl font-semibold text-white hover:text-[#DCCA87] transition-all duration-300"
                onClick={() => setToggleMenu(false)} // Close menu on click
              >
                Log In
              </a>
              <a
                href="/"
                className="border border-[#DCCA87] text-[#DCCA87] font-bold py-3 px-6 rounded text-xl hover:bg-[#DCCA87] hover:text-black transition-all"
                onClick={() => setToggleMenu(false)} // Close menu on click
              >
                Book Consultation
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;