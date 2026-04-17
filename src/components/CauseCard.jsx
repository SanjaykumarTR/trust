import React from 'react';
import { motion } from 'framer-motion';

const CauseCard = ({ icon: Icon, title, description, progress = 0, raised = 0, goal = 50000, onDonate }) => {
  const progressPercentage = (raised / goal) * 100;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white rounded-2xl premium-shadow p-6 hover:shadow-2xl transition-all duration-300 border border-gray-100"
    >
      {/* Icon */}
      <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full flex items-center justify-center mb-6 mx-auto">
        <Icon className="w-8 h-8 text-primary" />
      </div>

      {/* Content */}
      <h3 className="text-xl font-bold font-heading text-text mb-3 text-center">
        {title}
      </h3>
      <p className="text-gray-600 leading-relaxed mb-6 text-center text-sm">
        {description}
      </p>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-sm mb-2">
          <span className="font-semibold text-primary">₹{raised.toLocaleString()}</span>
          <span className="text-gray-500">Goal: ₹{goal.toLocaleString()}</span>
        </div>
        <div className="progress-bar">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="progress-fill rounded-full"
          ></motion.div>
        </div>
        <p className="text-xs text-gray-500 mt-2 text-center">
          {progressPercentage.toFixed(0)}% funded
        </p>
      </div>

      {/* Donate Button */}
      <button
        onClick={onDonate}
        className="w-full btn-primary flex items-center justify-center space-x-2"
      >
        <span>Support This Cause</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </button>
    </motion.div>
  );
};

export default CauseCard;
