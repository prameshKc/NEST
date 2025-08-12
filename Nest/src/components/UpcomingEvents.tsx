import React from 'react';
import { Calendar, Clock, MapPin, Users, ArrowRight } from 'lucide-react';

const UpcomingEvents = () => {
  const events = [
    {
      id: 1,
      title: 'Dashain Festival Celebration',
      date: '2025-10-15',
      dateDisplay: 'October 15, 2025',
      time: '6:00 PM - 10:00 PM',
      location: 'Hobart Community Center',
      description: 'Join us for the grand celebration of Dashain, the most significant festival in Nepali culture. Enjoy traditional food, cultural performances, and community bonding.',
      attendees: 200,
      image: 'https://images.pexels.com/photos/8926541/pexels-photo-8926541.jpeg?auto=compress&cs=tinysrgb&w=800',
      type: 'Festival',
      featured: true
    },
    {
      id: 2,
      title: 'Cultural Workshop: Traditional Crafts',
      date: '2025-11-05',
      dateDisplay: 'November 5, 2025',
      time: '2:00 PM - 5:00 PM',
      location: 'Sandy Bay Community Hall',
      description: 'Learn traditional Nepali handicrafts including pottery, weaving, and wood carving from master artisans.',
      attendees: 50,
      image: 'https://images.pexels.com/photos/8926847/pexels-photo-8926847.jpeg?auto=compress&cs=tinysrgb&w=800',
      type: 'Workshop',
      featured: false
    },
    {
      id: 3,
      title: 'Annual General Meeting',
      date: '2025-12-10',
      dateDisplay: 'December 10, 2025',
      time: '7:00 PM - 9:00 PM',
      location: 'Virtual & In-Person',
      description: 'NEST Annual General Meeting to review the year\'s achievements and plan for the future. All members welcome.',
      attendees: 100,
      image: 'https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=800',
      type: 'Meeting',
      featured: false
    }
  ];

  const featuredEvent = events.find(event => event.featured);
  const regularEvents = events.filter(event => !event.featured);

  return (
    <section id="events" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Upcoming Events</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Stay connected with our community through exciting events, cultural celebrations, 
            and educational programs throughout the year.
          </p>
        </div>

        {/* Featured Event */}
        {featuredEvent && (
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Featured Event</h3>
            <div className="bg-white rounded-xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              <div className="md:flex">
                <div className="md:w-1/2 h-64 md:h-auto">
                  <img
                    src={featuredEvent.image}
                    alt={featuredEvent.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:w-1/2 p-8">
                  <div className="flex items-center mb-4">
                    <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold mr-3">
                      {featuredEvent.type}
                    </span>
                    <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm font-semibold">
                      Featured
                    </span>
                  </div>
                  
                  <h4 className="text-2xl font-bold text-gray-900 mb-4">{featuredEvent.title}</h4>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center text-gray-600">
                      <Calendar className="mr-3 text-red-600" size={20} />
                      <span>{featuredEvent.dateDisplay}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Clock className="mr-3 text-red-600" size={20} />
                      <span>{featuredEvent.time}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="mr-3 text-red-600" size={20} />
                      <span>{featuredEvent.location}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Users className="mr-3 text-red-600" size={20} />
                      <span>{featuredEvent.attendees} expected attendees</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {featuredEvent.description}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all duration-200 hover:scale-105">
                      <span>Register Now</span>
                      <ArrowRight size={18} />
                    </button>
                    <button className="border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 hover:scale-105">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Regular Events */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">More Upcoming Events</h3>
          <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {regularEvents.map((event) => (
              <div key={event.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden">
                <div className="h-40 sm:h-48 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                
                <div className="p-4 sm:p-6">
                  <div className="flex items-center mb-4">
                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {event.type}
                    </span>
                  </div>
                  
                  <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">{event.title}</h4>
                  
                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex items-center text-gray-600">
                      <Calendar className="mr-2 text-red-600" size={16} />
                      <span>{event.dateDisplay}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Clock className="mr-2 text-red-600" size={16} />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="mr-2 text-red-600" size={16} />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-4 text-xs sm:text-sm leading-relaxed">
                    {event.description}
                  </p>
                  
                  <button className="w-full bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg font-semibold transition-all duration-200 hover:scale-105 touch-manipulation">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* View All Events Button */}
        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white px-8 py-4 rounded-lg font-semibold flex items-center space-x-2 mx-auto transition-all duration-200 hover:scale-105 hover:shadow-lg">
            <span>View All Events</span>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default UpcomingEvents;