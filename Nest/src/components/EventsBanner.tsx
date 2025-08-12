import React, { useEffect, useState } from 'react';
import { Calendar, MapPin, Clock } from 'lucide-react';

const EventsBanner = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const upcomingEvents = [
    {
      title: 'Dashain Festival Celebration',
      date: 'October 15, 2025',
      time: '6:00 PM - 10:00 PM',
      location: 'Hobart Community Center',
      type: 'Cultural Festival'
    },
    {
      title: 'Nepali Language Classes',
      date: 'Every Saturday',
      time: '10:00 AM - 12:00 PM',
      location: 'NEST Community Hub',
      type: 'Education'
    },
    {
      title: 'Cultural Workshop: Traditional Crafts',
      date: 'November 5, 2025',
      time: '2:00 PM - 5:00 PM',
      location: 'Sandy Bay Community Hall',
      type: 'Workshop'
    },
    {
      title: 'Annual General Meeting',
      date: 'December 10, 2025',
      time: '7:00 PM - 9:00 PM',
      location: 'Virtual & In-Person',
      type: 'Meeting'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % upcomingEvents.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [upcomingEvents.length]);

  return (
    <section className="bg-gradient-to-r from-red-600 to-orange-600 text-white py-3 sm:py-4 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0">
          <div className="flex items-center space-x-3">
            <Calendar className="text-yellow-300" size={24} />
            <h3 className="text-base sm:text-lg font-semibold">Upcoming Events</h3>
          </div>
          
          {/* Scrolling Event Display */}
          <div className="flex-1 mx-4 sm:mx-8 relative h-12 overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {upcomingEvents.map((event, index) => (
                <div key={index} className="w-full flex-shrink-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-6 text-xs sm:text-sm">
                      <span className="font-semibold">{event.title}</span>
                      <div className="hidden sm:flex items-center space-x-1">
                        <Calendar size={14} />
                        <span>{event.date}</span>
                      </div>
                      <div className="hidden sm:flex items-center space-x-1">
                        <Clock size={14} />
                        <span>{event.time}</span>
                      </div>
                      <div className="hidden sm:flex items-center space-x-1">
                        <MapPin size={14} />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="bg-white bg-opacity-20 hover:bg-opacity-30 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 hover:scale-105 whitespace-nowrap touch-manipulation">
            View All Events
          </button>
        </div>
      </div>
    </section>
  );
};

export default EventsBanner;