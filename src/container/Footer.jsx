import React from 'react';
import { FooterOverlay, Newsletter } from '../components';
import { FiFacebook, FiTwitter, FiInstagram } from 'react-icons/fi';
import { images } from '../constants';

const Footer = () => (
    <div className="w-full relative z-10 flex flex-col justify-start items-center bg-black pt-0 px-4 lg:px-8">
        <FooterOverlay />
        <Newsletter />

        <div className="w-full flex flex-col md:flex-row justify-between items-center mt-20 px-0 md:px-8 space-y-8 md:space-y-0">
            <div className="flex-1 mx-4 text-center">
                <h1 className="font-serif text-golden font-normal tracking-wider capitalize text-3xl leading-10 mb-4">
                    Contact Us
                </h1>
                <p className="text-white font-sans mb-2">Seoul, South Korea</p>
                <p className="text-white font-sans mb-2">999-999-9999</p>
                <p className="text-white font-sans mb-2">999-999-9999</p>
            </div>

            <div className="flex-1 mx-4 text-center">
                <img 
                    src={images.gericht} 
                    alt="footer logo" 
                    className="w-52 mx-auto mb-3"
                />
                <p className="text-white font-sans mb-4">
                    The best way to find yourself is to lose yourself in the service of others.
                </p>
                <img 
                    src={images.spoon} 
                    alt="footer spoon" 
                    className="mx-auto mb-4"
                />
                <div className="flex justify-center space-x-4 mt-2">
                    <FiFacebook className="text-white text-2xl cursor-pointer hover:text-golden" />
                    <FiTwitter className="text-white text-2xl cursor-pointer hover:text-golden" />
                    <FiInstagram className="text-white text-2xl cursor-pointer hover:text-golden" />
                </div>
            </div>

            <div className="flex-1 mx-4 text-center">
                <h1 className="font-serif text-golden font-normal tracking-wider capitalize text-3xl leading-10 mb-4">
                    Working Hours
                </h1>
                <p className="text-white font-sans mb-2">Monday-Friday:</p>
                <p className="text-white font-sans mb-4">08:00 am - 12:00 am</p>
                <p className="text-white font-sans mb-2">Saturday-Sunday:</p>
                <p className="text-white font-sans mb-2">07:00 am - 11:00 pm</p>
            </div>
        </div>

        <div className="mt-12 mb-6">
            <p className="text-white font-sans">
                2026 Floral Fantasies. All Rights Reserved.
            </p>
        </div>
    </div>
);

export default Footer;