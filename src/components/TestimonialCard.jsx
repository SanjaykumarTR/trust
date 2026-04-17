import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const TestimonialCard = ({ name, city, story, rating = 5, image }) => {
  const renderStars = () => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${i < rating ? 'text-secondary fill-secondary' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl premium-shadow p-8 hover:shadow-2xl transition-all duration-300 relative border border-gray-100"
    >
      {/* Quote Icon */}
      <div className="absolute top-6 right-6 w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center">
        <Quote className="w-6 h-6 text-primary" />
      </div>

      {/* Rating */}
      <div className="flex space-x-1 mb-6">
        {renderStars()}
      </div>

      {/* Story */}
      <p className="text-gray-700 leading-relaxed mb-8 italic text-lg">
        "{story}"
      </p>

      {/* Author */}
      <div className="flex items-center space-x-4">
        <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-secondary">
          <img
            src={image || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&size=128`}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h4 className="font-bold font-heading text-text">{name}</h4>
          <p className="text-sm text-gray-500">{city}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;
