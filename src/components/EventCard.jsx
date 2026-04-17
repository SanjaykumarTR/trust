import React from 'react';
import { Calendar, MapPin, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const EventCard = ({ title, date, location, description, image, onRegister }) => {
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white rounded-2xl premium-shadow overflow-hidden hover:shadow-2xl transition-all duration-300 group"
    >
      {/* Event Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={image || 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&q=80'}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute top-4 right-4 bg-secondary text-black font-bold px-3 py-1 rounded-full text-sm">
          Upcoming
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold font-heading text-text mb-4 line-clamp-2">
          {title}
        </h3>

        {/* Event Details */}
        <div className="space-y-3 mb-6">
          <div className="flex items-center text-gray-600">
            <Calendar className="w-4 h-4 mr-3 text-primary" />
            <span className="text-sm">{formatDate(date)}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <MapPin className="w-4 h-4 mr-3 text-primary" />
            <span className="text-sm">{location}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Users className="w-4 h-4 mr-3 text-primary" />
            <span className="text-sm">50+ Participants Expected</span>
          </div>
        </div>

        <p className="text-gray-600 text-sm mb-6 line-clamp-3">
          {description}
        </p>

        {/* Register Button */}
        <button
          onClick={onRegister}
          className="w-full btn-primary flex items-center justify-center space-x-2"
        >
          <span>Join Event</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
      </div>
    </motion.div>
  );
};

export default EventCard;
