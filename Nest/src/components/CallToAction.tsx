import React from 'react';
import { Heart, Users, Gift, ArrowRight } from 'lucide-react';

const CallToAction = () => {
  const actions = [
    {
      icon: Users,
      title: 'Become a Member',
      description: 'Join our vibrant community and gain access to all programs, events, and exclusive member benefits.',
      buttonText: 'Join Now',
      buttonClass: 'bg-red-600 hover:bg-red-700 text-white'
    },
    {
      icon: Heart,
      title: 'Volunteer With Us',
      description: 'Share your skills and time to help strengthen our community and support fellow members.',
      buttonText: 'Get Involved',
      buttonClass: 'bg-blue-600 hover:bg-blue-700 text-white'
    },
    {
      icon: Gift,
      title: 'Support Our Cause',
      description: 'Your donations help us continue our mission of preserving culture and supporting our community.',
      buttonText: 'Donate',
      buttonClass: 'bg-orange-600 hover:bg-orange-700 text-white'
    }
  ];

  return (
    <section id="get-involved" className="py-20 bg-gradient-to-br from-gray-900 via-red-900 to-orange-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6">Get Involved</h2>
          <p className="text-xl opacity-90 max-w-3xl mx-auto leading-relaxed">
            There are many ways to be part of our community. Whether you want to join as a member, 
            volunteer your time, or support our mission, we welcome your participation.
          </p>
        </div>

        {/* Action Cards */}
        <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-16">
          {actions.map((action, index) => (
            <div key={index} className="bg-white bg-opacity-10 backdrop-blur-lg rounded-xl p-6 sm:p-8 text-center hover:bg-opacity-20 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <action.icon className="mx-auto mb-4 sm:mb-6 text-yellow-300" size={40} />
              <h3 className="text-xl sm:text-2xl font-bold mb-4">{action.title}</h3>
              <p className="opacity-90 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
                {action.description}
              </p>
              <button className={`${action.buttonClass} px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold flex items-center space-x-2 mx-auto transition-all duration-200 hover:scale-105 hover:shadow-lg touch-manipulation text-sm sm:text-base`}>
                <span>{action.buttonText}</span>
                <ArrowRight size={18} />
              </button>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-xl p-6 sm:p-8 text-center">
          <h3 className="text-xl sm:text-2xl font-bold mb-4">Stay Connected</h3>
          <p className="opacity-90 mb-6 max-w-2xl mx-auto text-sm sm:text-base">
            Subscribe to our newsletter to receive updates about upcoming events, 
            programs, and community news directly in your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-white bg-opacity-20 backdrop-blur-sm border border-white border-opacity-30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:border-transparent text-sm sm:text-base"
            />
            <button className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold transition-all duration-200 hover:scale-105 hover:shadow-lg touch-manipulation text-sm sm:text-base">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;