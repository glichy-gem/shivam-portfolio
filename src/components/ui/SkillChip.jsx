import React, { useState } from 'react';
import { motion } from 'framer-motion';

const SkillChip = ({ skill, index, delay = 0 }) => {
  const [isHovered, setIsHovered] = useState(false);

  const getProficiencyColor = (level) => {
    if (level >= 90) return 'bg-green-500';
    if (level >= 80) return 'bg-blue-500';
    if (level >= 70) return 'bg-purple-500';
    return 'bg-orange-500';
  };

  const getProficiencyLabel = (level) => {
    if (level >= 90) return 'Expert';
    if (level >= 80) return 'Advanced';
    if (level >= 70) return 'Intermediate';
    return 'Beginner';
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: delay + index * 0.05 }}
      whileHover={{ 
        scale: 1.05, 
        y: -5,
        transition: { duration: 0.2 }
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative group cursor-pointer"
    >
      <div className="bg-white dark:bg-secondary-800 rounded-2xl p-4 shadow-lg border border-secondary-200 dark:border-secondary-700 hover:shadow-xl transition-all duration-300 min-h-[120px] flex flex-col justify-between">
        {/* Skill Header */}
        <div className="flex items-center space-x-3 mb-3">
          <div className="text-2xl">{skill.icon}</div>
          <div className="flex-1">
            <h4 className="font-semibold text-secondary-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
              {skill.name}
            </h4>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs text-secondary-500 dark:text-secondary-400">
              {getProficiencyLabel(skill.level)}
            </span>
            <span className="text-xs font-medium text-secondary-600 dark:text-secondary-300">
              {skill.level}%
            </span>
          </div>
          
          <div className="w-full bg-secondary-200 dark:bg-secondary-700 rounded-full h-2 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${skill.level}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: delay + index * 0.05 + 0.3 }}
              className={`h-full rounded-full ${getProficiencyColor(skill.level)} relative`}
            >
              {/* Shine effect */}
              <motion.div
                initial={{ x: '-100%' }}
                whileInView={{ x: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: delay + index * 0.05 + 0.8 }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />
            </motion.div>
          </div>
        </div>

        {/* Hover Effect Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 bg-primary-600/10 dark:bg-primary-400/10 rounded-2xl pointer-events-none"
        />
      </div>

      {/* Tooltip */}
      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.8 }}
        animate={{ 
          opacity: isHovered ? 1 : 0, 
          y: isHovered ? 0 : 10,
          scale: isHovered ? 1 : 0.8
        }}
        transition={{ duration: 0.2 }}
        className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-secondary-900 dark:bg-secondary-100 text-white dark:text-secondary-900 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap pointer-events-none z-10"
      >
        {skill.level}% Proficiency
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-secondary-900 dark:border-t-secondary-100"></div>
      </motion.div>
    </motion.div>
  );
};

export default SkillChip;
