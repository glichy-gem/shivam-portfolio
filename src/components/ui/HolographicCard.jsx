import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

const HolographicCard = ({ children, className = "" }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setMousePosition({ x, y });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setMousePosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      className={`relative overflow-hidden rounded-2xl ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        background: isHovered 
          ? `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(20, 184, 166, 0.1), rgba(59, 130, 246, 0.1), rgba(168, 85, 247, 0.1))`
          : 'transparent',
        transition: 'background 0.3s ease'
      }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      {/* Professional border effect */}
      <div 
        className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `linear-gradient(135deg, 
            rgba(20, 184, 166, 0.1), 
            rgba(59, 130, 246, 0.1), 
            rgba(20, 184, 166, 0.1))`,
          padding: '1px',
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'xor'
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 bg-white/90 dark:bg-secondary-800/90 backdrop-blur-sm rounded-2xl">
        {children}
      </div>

      {/* Subtle scanning line effect */}
      {isHovered && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ y: '-100%' }}
          animate={{ y: '100%' }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        >
          <div className="w-full h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
        </motion.div>
      )}
    </motion.div>
  );
};

export default HolographicCard;
