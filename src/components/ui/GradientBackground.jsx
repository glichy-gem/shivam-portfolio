import React from 'react';
import { motion } from 'framer-motion';

const GradientBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Main gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-primary-100 dark:from-secondary-900 dark:via-secondary-800 dark:to-secondary-900" />
      
      {/* Animated floating shapes */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -100, 0],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-20 left-10 w-32 h-32 bg-primary-200/30 dark:bg-primary-800/20 rounded-full blur-xl"
      />
      
      <motion.div
        animate={{
          x: [0, -80, 0],
          y: [0, 120, 0],
          rotate: [360, 180, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-40 right-20 w-24 h-24 bg-primary-300/20 dark:bg-primary-700/20 rounded-full blur-lg"
      />
      
      <motion.div
        animate={{
          x: [0, 60, 0],
          y: [0, -80, 0],
          rotate: [0, 120, 240, 360],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-32 left-1/4 w-20 h-20 bg-primary-400/25 dark:bg-primary-600/20 rounded-full blur-md"
      />
      
      <motion.div
        animate={{
          x: [0, -40, 0],
          y: [0, 60, 0],
          rotate: [360, 240, 120, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-20 right-1/3 w-16 h-16 bg-primary-500/30 dark:bg-primary-500/20 rounded-full blur-sm"
      />
      
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <div className="h-full w-full" style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }} />
      </div>
    </div>
  );
};

export default GradientBackground;
