import React from 'react';
import { BookOpen, Music, Users, Utensils, Baby, Briefcase } from 'lucide-react';

const ProgramsSection = () => {
  const programs = [
    {
      icon: BookOpen,
      title: 'Nepali Language Classes',
      description: 'Weekly classes for children and adults to learn and maintain Nepali language skills, ensuring our heritage language continues through generations.',
      schedule: 'Every Saturday, 10:00 AM - 12:00 PM',
      image: 'https://images.pexels.com/photos/8923097/pexels-photo-8923097.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Music,
      title: 'Cultural Dance & Music',
      description: 'Traditional Nepali dance and music lessons including folk dances, classical forms, and musical instrument training for all age groups.',
      schedule: 'Wednesdays & Sundays, 6:00 PM - 8:00 PM',
      image: 'https://images.pexels.com/photos/8926541/pexels-photo-8926541.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Users,
      title: 'Youth Leadership Program',
      description: 'Empowering young Nepali-Australians through leadership training, cultural awareness, and community engagement opportunities.',
      schedule: 'Monthly workshops & activities',
      image: 'https://images.pexels.com/photos/8926936/pexels-photo-8926936.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Utensils,
      title: 'Community Kitchen',
      description: 'Cooking classes featuring traditional Nepali cuisine, bringing families together while preserving culinary traditions.',
      schedule: 'First Sunday of each month',
      image: 'https://images.pexels.com/photos/8926847/pexels-photo-8926847.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Baby,
      title: 'Family Support Services',
      description: 'Comprehensive support for new families including settlement assistance, childcare coordination, and peer mentoring programs.',
      schedule: 'Available on-demand',
      image: 'https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Briefcase,
      title: 'Professional Networking',
      description: 'Career development workshops, professional networking events, and mentorship programs for career advancement.',
      schedule: 'Quarterly networking events',
      image: 'https://images.pexels.com/photos/8923097/pexels-photo-8923097.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  return (
    <section id="programs" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Programs</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            NEST offers a comprehensive range of programs designed to strengthen our 
            community, preserve our culture, and support personal and professional growth.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {programs.map((program, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden">
              {/* Image */}
              <div className="h-40 sm:h-48 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              
              {/* Content */}
              <div className="p-4 sm:p-6">
                <div className="flex items-center mb-4">
                  <program.icon className="text-red-600 mr-3" size={24} />
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900">{program.title}</h3>
                </div>
                
                <p className="text-sm sm:text-base text-gray-600 mb-4 leading-relaxed">
                  {program.description}
                </p>
                
                <div className="bg-gray-50 p-3 rounded-lg mb-4">
                  <p className="text-sm font-medium text-gray-700">
                    <span className="text-red-600">Schedule:</span> {program.schedule}
                  </p>
                </div>
                
                <button className="w-full bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg font-semibold transition-all duration-200 hover:scale-105 touch-manipulation">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center bg-gradient-to-r from-red-600 to-orange-600 rounded-xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">Ready to Get Involved?</h3>
          <p className="text-lg mb-6 opacity-90">
            Join our programs and become part of Tasmania's vibrant Nepali community
          </p>
          <button className="bg-white text-red-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-all duration-200 hover:scale-105 hover:shadow-lg">
            Register Today
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;