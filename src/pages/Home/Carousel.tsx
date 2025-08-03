import React, { useState, useEffect } from 'react';

import C1 from "../../assets/carousel_images/C1.jpg";
import C2 from "../../assets/carousel_images/C2.jpg";
import C3 from "../../assets/carousel_images/C3.jpg";
import C4 from "../../assets/carousel_images/C4.jpg";

// Define the type for the Carousel component's props
interface CarouselProps {
  images: string[]; // images prop is an array of strings (image URLs)
}



// Carousel Component
const Carousel: React.FC<CarouselProps> = ({ images }) => {
  // useState now explicitly types currentIndex as a number
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  // Effect to handle automatic sliding
  useEffect(() => {
    const interval = setInterval(() => {
      // FIX: Changed prevIndex.length to images.length
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000); // Change image every 3 seconds

    // Cleanup interval on component unmount
    return () => clearInterval(interval);
  }, [images.length]); // Re-run effect if images array length changes

  // Function to go to the previous slide
  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  // Function to go to the next slide
  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  // Function to go to a specific slide based on index
  const goToSlide = (index: number) => { // index parameter explicitly typed as number
    setCurrentIndex(index);
  };

  return (
    <div className="relative h-full w-full max-w-6xl mx-auto rounded-xl overflow-hidden shadow-2xl bg-white">
      {/* Carousel container */}
      <div className="relative h-600 sm:h-80 md:h-136">
        {images.map((image: string, index: number) => ( // image and index explicitly typed
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === currentIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={image}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover rounded-xl"
              // Fallback for broken images (though less likely with local imports)
              onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => { // e explicitly typed
                e.currentTarget.onerror = null; // Prevents infinite loop
                e.currentTarget.src = `https://placehold.co/800x400/CCCCCC/000000?text=Image+Load+Error`;
              }}
            />
          </div>
        ))}
      </div>

      {/* Navigation buttons */}
      <button
        onClick={goToPrevious}
        className="absolute top-1/2 left-4 -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-75 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75"
        aria-label="Previous slide"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>
      <button
        onClick={goToNext}
        className="absolute top-1/2 right-4 -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-75 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75"
        aria-label="Next slide"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {images.map((_: string, index: number) => ( // _ and index explicitly typed
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors duration-300 ${
              index === currentIndex ? 'bg-white' : 'bg-gray-400'
            } hover:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75`}
            aria-label={`Go to slide ${index + 1}`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default Carousel;