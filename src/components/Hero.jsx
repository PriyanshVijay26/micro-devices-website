import { useState, useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import { FaChevronLeft, FaChevronRight, FaPlay } from "react-icons/fa";

const Hero = () => {
  const { sliderImages } = useAppContext();
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Next & Previous Slide Functions
  const nextSlide = () =>
    setCurrent((prev) => (prev + 1) % sliderImages.length);
  const prevSlide = () =>
    setCurrent(
      (prev) => (prev - 1 + sliderImages.length) % sliderImages.length
    );

  // Auto-play using useEffect
  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(nextSlide, 4000); // Change slide every 4 sec
      return () => clearInterval(interval);
    }
  }, [isPlaying]);

  const goToSlide = (index) => {
    setCurrent(index);
  };

  return (
    <section className="relative w-full min-h-screen bg-gradient-to-br from-secondary-50 via-white to-primary-50 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-100 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent-100 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-primary-50 to-accent-50 rounded-full blur-3xl opacity-20"></div>
      </div>

      {/* Main Content Container */}
      <div className="relative h-screen flex items-center justify-center pt-20">
        {/* Navigation Buttons */}
        <button 
          className="absolute left-6 top-1/2 transform -translate-y-1/2 z-20 group"
          onClick={prevSlide}
          aria-label="Previous slide"
        >
          <div className="bg-white/90 backdrop-blur-sm rounded-full p-4 shadow-large group-hover:bg-white group-hover:scale-110 transition-all duration-300">
            <FaChevronLeft className="text-primary-600 text-xl group-hover:text-primary-700" />
          </div>
        </button>

        <button 
          className="absolute right-6 top-1/2 transform -translate-y-1/2 z-20 group"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <div className="bg-white/90 backdrop-blur-sm rounded-full p-4 shadow-large group-hover:bg-white group-hover:scale-110 transition-all duration-300">
            <FaChevronRight className="text-primary-600 text-xl group-hover:text-primary-700" />
          </div>
        </button>

        {/* Slide Content */}
        <div className="relative w-full h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center h-full">
            {/* Text Content */}
            <div className="hidden lg:flex flex-col justify-center w-1/2 pr-8 animate-slideUp">
              <div className="space-y-6">
                <div className="inline-flex items-center px-4 py-2 bg-primary-50 rounded-full border border-primary-200">
                  <span className="text-sm font-medium text-primary-700">Advanced Biometric Solutions</span>
                </div>
                
                <h1 className="text-5xl lg:text-6xl font-bold">
                  <span className="text-secondary-900">Secure Your</span>
                  <br />
                  <span className="text-gradient">Digital Future</span>
                </h1>
                
                <p className="text-xl text-secondary-600 leading-relaxed max-w-lg">
                  Leading-edge biometric technology and security solutions for businesses worldwide. 
                  Experience the future of identity verification.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <button className="btn-primary group">
                    Explore Products
                    <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                  <button className="btn-secondary group">
                    <FaPlay className="w-4 h-4 mr-2" />
                    Watch Demo
                  </button>
                </div>
              </div>
            </div>

            {/* Image Content */}
            <div className="w-full lg:w-1/2 flex items-center justify-center relative">
              <div className="relative w-full max-w-2xl">
                {/* Image Container with enhanced styling */}
                <div className="relative overflow-hidden rounded-3xl shadow-large bg-gradient-to-br from-white to-secondary-50 p-4">
                  <div className="aspect-w-16 aspect-h-10 relative overflow-hidden rounded-2xl">
                    <img
                      src={sliderImages[current].img}
                      alt={`Slide ${current + 1}`}
                      className="w-full h-full object-contain transition-all duration-700 hover:scale-105"
                    />
                    
                    {/* Image Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent"></div>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary-500 rounded-full animate-pulse"></div>
                <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-accent-500 rounded-full animate-bounce-slow"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Text Overlay */}
        <div className="lg:hidden absolute inset-x-0 bottom-32 px-6 text-center animate-fadeIn">
          <div className="glass-effect rounded-2xl p-6 mx-auto max-w-md">
            <h2 className="text-2xl font-bold text-secondary-900 mb-2">
              Advanced Biometric Solutions
            </h2>
            <p className="text-secondary-600 mb-4">
              Secure your digital future with cutting-edge technology
            </p>
            <button className="btn-primary w-full">
              Explore Products
            </button>
          </div>
        </div>
      </div>

      {/* Enhanced Dots Navigation */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex items-center space-x-3 bg-white/90 backdrop-blur-sm rounded-full px-4 py-3 shadow-large">
          {sliderImages.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`relative transition-all duration-300 ${
                current === index ? "w-8" : "w-3"
              } h-3 rounded-full ${
                current === index
                  ? "bg-gradient-to-r from-primary-600 to-primary-700"
                  : "bg-secondary-300 hover:bg-secondary-400"
              }`}
            >
              {current === index && (
                <div className="absolute inset-0 rounded-full bg-primary-600 animate-pulse"></div>
              )}
            </button>
          ))}
          
          {/* Play/Pause Button */}
          <div className="w-px h-4 bg-secondary-300 mx-2"></div>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`p-2 rounded-full transition-all duration-200 ${
              isPlaying 
                ? "bg-primary-50 text-primary-600" 
                : "bg-secondary-100 text-secondary-600"
            } hover:scale-110`}
          >
            {isPlaying ? (
              <div className="w-3 h-3 bg-current rounded-sm"></div>
            ) : (
              <FaPlay className="w-3 h-3" />
            )}
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-secondary-200">
        <div 
          className="h-full bg-gradient-to-r from-primary-600 to-primary-700 transition-all duration-300 ease-linear"
          style={{ 
            width: `${((current + 1) / sliderImages.length) * 100}%` 
          }}
        ></div>
      </div>
    </section>
  );
};

export default Hero;
