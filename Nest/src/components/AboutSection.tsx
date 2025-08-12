import React from 'react';
import { Heart, Users, Globe, Award } from 'lucide-react';

const AboutSection = () => {
  const stats = [
    { icon: Users, number: '500+', label: 'Community Members' },
    { icon: Globe, number: '15+', label: 'Years Serving' },
    { icon: Heart, number: '100+', label: 'Events Organized' },
    { icon: Award, number: '10+', label: 'Community Awards' }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">About NEST</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            The Nepali Society of Tasmania (NEST) is a vibrant community organization 
            dedicated to preserving and promoting Nepali culture while fostering 
            integration and support for Nepali families across Tasmania.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Mission</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              NEST serves as a bridge between the rich cultural heritage of Nepal and 
              our Australian home in Tasmania. We create opportunities for cultural 
              exchange, provide support to newly arrived families, and celebrate the 
              diversity that makes our community stronger.
            </p>
            
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Vision</h3>
            <p className="text-gray-600 mb-8 leading-relaxed">
              To build a thriving, inclusive Nepali-Australian community in Tasmania 
              where cultural traditions are preserved, new generations are connected 
              to their roots, and everyone feels welcomed and supported.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 hover:scale-105 hover:shadow-lg">
                Join Our Community
              </button>
              <button className="border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 hover:scale-105">
                Learn More
              </button>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/8926847/pexels-photo-8926847.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              alt="Nepali community gathering"
              className="rounded-lg shadow-xl w-full h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent rounded-lg"></div>
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center bg-white p-4 sm:p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
              <stat.icon className="mx-auto text-red-600 mb-3 sm:mb-4" size={32} />
              <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
              <div className="text-sm sm:text-base text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;