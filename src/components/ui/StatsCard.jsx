import React from 'react';
import { motion } from 'framer-motion';

const StatsCard = ({ 
  number, 
  label, 
  description, 
  icon: Icon, 
  delay = 0,
  className = "" 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ 
        y: -5,
        transition: { duration: 0.2 }
      }}
      className={`bg-white/50 dark:bg-secondary-800/50 backdrop-blur-sm border border-secondary-200 dark:border-secondary-700 rounded-2xl p-6 text-center hover:shadow-lg transition-shadow duration-300 ${className}`}
    >
      {Icon && (
        <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-full mb-4">
          <Icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
        </div>
      )}
      
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: delay + 0.2 }}
        className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2"
      >
        {number}
      </motion.div>
      
      <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-2">
        {label}
      </h3>
      
      {description && (
        <p className="text-sm text-secondary-600 dark:text-secondary-300">
          {description}
        </p>
      )}
    </motion.div>
  );
};

export default StatsCard;
