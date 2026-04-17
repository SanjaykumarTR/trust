import React from 'react';
import { Gift, Book, Heart, Home } from 'lucide-react';
import { motion } from 'framer-motion';

const DonationCard = ({ icon: Icon, title, amount, description, color = 'primary' }) => {
  const colorClasses = {
    primary: 'from-primary to-secondary',
    secondary: 'from-secondary to-accent',
    accent: 'from-accent to-blue-400',
    green: 'from-green-500 to-emerald-500',
  };

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      className="bg-white rounded-2xl premium-shadow p-8 hover:shadow-2xl transition-all duration-300 border border-gray-100 text-center relative overflow-hidden group"
    >
      {/* Background Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${colorClasses[color]} opacity-5 group-hover:opacity-10 transition-opacity`}></div>

      {/* Amount Badge */}
      <div className="relative mb-6">
        <div className="inline-block bg-gradient-to-r from-secondary to-accent text-black font-bold px-6 py-2 rounded-full text-2xl shadow-lg">
          ₹{amount.toLocaleString()}
        </div>
      </div>

      {/* Icon */}
      <div className="relative mb-6 mx-auto">
        <div className={`w-20 h-20 bg-gradient-to-br ${colorClasses[color]} rounded-full flex items-center justify-center`}>
          <Icon className="w-10 h-10 text-white" />
        </div>
      </div>

      {/* Content */}
      <h3 className="text-2xl font-bold font-heading text-text mb-4 relative">
        {title}
      </h3>
      <p className="text-gray-600 leading-relaxed mb-8 relative">
        {description}
      </p>

      {/* Donate Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-full btn-primary relative"
      >
        <span className="flex items-center justify-center space-x-2">
          <Gift className="w-5 h-5" />
          <span>Donate</span>
        </span>
      </motion.button>
    </motion.div>
  );
};

export default DonationCard;
