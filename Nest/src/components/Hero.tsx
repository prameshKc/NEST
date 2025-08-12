import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: 'https://scontent-syd2-1.xx.fbcdn.net/v/t39.30808-6/524847966_744121244930921_5750947319286451266_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=f727a1&_nc_ohc=5owWwHEqLxUQ7kNvwFacBHp&_nc_oc=Admnt0_FFAajEhwfKNs0o5hTD0q-Ne88fUOQD-LoENbrVWXBzVY1XIe_yeCuJ3XvOtU&_nc_zt=23&_nc_ht=scontent-syd2-1.xx&_nc_gid=jxOFyCLbZSPjNvJ1zQaByA&oh=00_AfVrcwgNlmKaVYfGJKEw43IQOy6Hp7M-ENc3Zo0PsMqp9w&oe=689F3529',
      title: 'Preserving Nepali Culture in Tasmania',
      subtitle: 'Building bridges between our heritage and Australian home',
      alt: 'Nepali families in traditional dress celebrating cultural festival together'
    },
    {
      image: 'https://scontent-syd2-1.xx.fbcdn.net/v/t39.30808-6/525301942_744105698265809_755301275307094471_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=f727a1&_nc_ohc=hnnrLQHsKzMQ7kNvwGEgZuX&_nc_oc=AdmwwtVXQiqeZBWUZJYYiTEKRObVGSdmg_edPYox4cwHEROLUZmua9mszWIFBTaytmQ&_nc_zt=23&_nc_ht=scontent-syd2-1.xx&_nc_gid=lXJ_CfpNdPqQfSb5mjc-PQ&oh=00_AfVkljECHmOn6jIBaJ-lPKM0YLZDNCcXzNOXGZqN_KPz8g&oe=689F383A',
      title: 'Community Unity & Support',
      subtitle: 'Connecting Nepali families across Tasmania through shared values',
      alt: 'Traditional Nepali cultural dance performance with colorful costumes'
    },
    {
      image: 'https://scontent-syd2-1.xx.fbcdn.net/v/t39.30808-6/525246210_744106104932435_3133028092209355612_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=f727a1&_nc_ohc=KDw7igGUtA0Q7kNvwHoVExS&_nc_oc=AdmkW6bAgFFCDoTV682iILxrmhwpTvZNOAdu_SXrFoAhUU97j85UBoWLrGeOHo5btiE&_nc_zt=23&_nc_ht=scontent-syd2-1.xx&_nc_gid=YSGZvCw0ypJ3BU2NO4Y3XA&oh=00_AfWnwPY4VcJzRhaPfUwjg1ixQJIji1wYjwFZXSrrBurEBw&oe=689F28B1',
      title: 'Cultural Programs & Events',
      subtitle: 'Celebrating festivals, traditions, and creating lasting memories',
      alt: 'Nepali community members participating in traditional cultural activities'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section id="home" className="relative h-[600px] md:h-[700px] overflow-hidden">
      {/* Image Carousel */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-40 hover:bg-opacity-60 text-white p-2 rounded-full transition-all duration-200 hover:scale-110 shadow-lg touch-manipulation"
        aria-label="Previous slide"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-40 hover:bg-opacity-60 text-white p-2 rounded-full transition-all duration-200 hover:scale-110 shadow-lg touch-manipulation"
        aria-label="Next slide"
      >
        <ChevronRight size={20} />
      </button>

      {/* Content Overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center text-white px-4 sm:px-6 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            {slides[currentSlide].title}
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed">
            {slides[currentSlide].subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <button className="bg-red-600 hover:bg-red-700 text-white px-4 sm:px-8 py-2 sm:py-4 rounded-lg text-sm sm:text-base font-semibold flex items-center justify-center space-x-2 transition-all duration-200 hover:scale-105 hover:shadow-lg touch-manipulation">
              <span>Join Our Community</span>
              <ArrowRight size={16} className="sm:w-5 sm:h-5" />
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-4 sm:px-8 py-2 sm:py-4 rounded-lg text-sm sm:text-base font-semibold transition-all duration-200 hover:scale-105 touch-manipulation">
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 sm:space-x-3 bg-black bg-opacity-30 px-3 py-2 rounded-full backdrop-blur-sm">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-200 touch-manipulation ${
              index === currentSlide ? 'bg-white scale-110 sm:scale-125' : 'bg-white bg-opacity-50 hover:bg-opacity-75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;