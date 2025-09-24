import React from 'react';
import { motion } from 'framer-motion';
import { FaUser } from 'react-icons/fa';

const ProfilePicture = ({ 
  src, 
  alt = "Profile Picture", 
  size = "large",
  className = "" 
}) => {
  const sizeClasses = {
    small: 'w-16 h-16',
    medium: 'w-24 h-24',
    large: 'w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64',
    xlarge: 'w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96'
  };

  return (
    <div className={`relative ${className}`}>
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`${sizeClasses[size]} mx-auto relative`}
      >
        {/* Outer ring */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600 p-1 animate-spin-slow">
          <div className="w-full h-full bg-white dark:bg-secondary-900 rounded-full"></div>
        </div>
        
        {/* Profile image container */}
        <div className="absolute inset-1 rounded-full overflow-hidden bg-secondary-100 dark:bg-secondary-800">
          {src ? (
            <img
              src={src}
              alt={alt}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
          ) : null}
          
          {/* Fallback icon */}
          <div className={`${src ? 'hidden' : 'flex'} w-full h-full items-center justify-center bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900 dark:to-primary-800`}>
            <FaUser size={size === 'large' || size === 'xlarge' ? 48 : 24} className="text-primary-600 dark:text-primary-400" />
          </div>
        </div>
        
        {/* Floating elements */}
        <motion.div
          animate={{ 
            y: [0, -10, 0],
            rotate: [0, 5, 0]
          }}
          transition={{ 
            duration: 3, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute -top-2 -right-2 w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg"
        >
          AI
        </motion.div>
        
        <motion.div
          animate={{ 
            y: [0, -8, 0],
            rotate: [0, -5, 0]
          }}
          transition={{ 
            duration: 2.5, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 0.5
          }}
          className="absolute -bottom-2 -left-2 w-6 h-6 bg-secondary-500 dark:bg-secondary-400 rounded-full flex items-center justify-center text-white dark:text-secondary-900 text-xs font-bold shadow-lg"
        >
          ML
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ProfilePicture;
