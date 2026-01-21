import React from 'react';
import { SubHeading } from '../components'; // Assuming SubHeading is styled with Tailwind or will be
import { BsInstagram, BsArrowLeftShort, BsArrowRightShort } from 'react-icons/bs';

// We pass in title, subtitle, description, and an array of images as props
const Gallery = ({ title, subtitle, description, displayImages }) => {
    const scrollRef = React.useRef(null);

    const scroll = (direction) => {
        const { current } = scrollRef;
        if (direction === 'left') {
            current.scrollLeft -= 300;
        } else {
            current.scrollLeft += 300;
        }
    };

    return (
        <div className="app__gallery w-full flex flex-col md:flex-row bg-black py-16 px-4 md:px-8 lg:px-24" id="gallery">
            <div className="app__gallery-content flex flex-1 flex-col justify-center items-center min-w-[300px] md:min-w-[500px] px-4 md:px-8 lg:pr-16">
                <SubHeading title={subtitle} />
                <h1 className="headtext__cormorant text-5xl md:text-6xl lg:text-7xl text-golden font-bold mt-4">
                    {title}
                </h1>
                <p className="text-[#AAA] text-base md:text-lg my-8" style={{ color: '#AAA', marginTop: '2rem' }}>
                    {description}
                </p>
                <button
                    type="button"
                    className="bg-transparent border-2 border-golden text-golden px-6 py-2 rounded-md font-bold cursor-pointer hover:bg-golden hover:text-black transition-colors duration-300 custom__button"
                >
                    View More
                </button>
            </div>

            <div className="app__gallery-images flex flex-1 flex-col max-w-full md:max-w-1/2 relative mt-8 md:mt-0">
                <div
                    className="app__gallery-images_container flex flex-row w-full overflow-x-scroll no-scrollbar"
                    ref={scrollRef}
                >
                    {/* We map over the prop instead of the hardcoded array */}
                    {displayImages.map((image, index) => (
                        <div
                            className="app__gallery-images_card flex flex-center relative min-w-[240px] md:min-w-[301px] h-[320px] md:h-[447px] mr-4 md:mr-8"
                            key={`gallery_image-${index + 1}`}
                        >
                            <img
                                src={image}
                                alt="gallery"
                                className="w-full h-full object-cover opacity-100 transition-opacity duration-500 ease"
                            />
                            <BsInstagram className="gallery__image-icon absolute text-white text-3xl opacity-0 transition-opacity duration-500 ease cursor-pointer" />
                        </div>
                    ))}
                </div>
                <div className="app__gallery-images_arrows flex justify-between items-center w-full px-4 py-2 absolute bottom-5 z-10">
                    <BsArrowLeftShort
                        className="gallery__arrow-icon text-amber-400 text-4xl cursor-pointer bg-black rounded-md p-1 hover:text-white"
                        onClick={() => scroll('left')}
                    />
                    <BsArrowRightShort
                        className="gallery__arrow-icon text-amber-400 text-4xl cursor-pointer bg-black rounded-md p-1 hover:text-white"
                        onClick={() => scroll('right')}
                    />
                </div>
            </div>
        </div>
    );
};

// You might need to add this to your main CSS file (e.g., index.css)
// to hide the scrollbar for the .no-scrollbar class:
/*
.no-scrollbar::-webkit-scrollbar {
    display: none;
}
.no-scrollbar {
    -ms-overflow-style: none;  // IE and Edge
    scrollbar-width: none;     // Firefox
}
*/

export default Gallery;