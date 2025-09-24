import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaClock, FaUsers, FaHeart, FaLightbulb, FaTrophy } from 'react-icons/fa';

const ActivityCard = ({ activity, type, index, delay = 0 }) => {
  const [isHovered, setIsHovered] = useState(false);

  const getColorClasses = (color) => {
    const colors = {
      green: {
        border: 'border-green-500 dark:border-green-400',
        bg: 'bg-green-50 dark:bg-green-900/20',
        text: 'text-green-600 dark:text-green-400',
        badge: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200'
      },
      blue: {
        border: 'border-blue-500 dark:border-blue-400',
        bg: 'bg-blue-50 dark:bg-blue-900/20',
        text: 'text-blue-600 dark:text-blue-400',
        badge: 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200'
      },
      purple: {
        border: 'border-purple-500 dark:border-purple-400',
        bg: 'bg-purple-50 dark:bg-purple-900/20',
        text: 'text-purple-600 dark:text-purple-400',
        badge: 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-200'
      },
      orange: {
        border: 'border-orange-500 dark:border-orange-400',
        bg: 'bg-orange-50 dark:bg-orange-900/20',
        text: 'text-orange-600 dark:text-orange-400',
        badge: 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-200'
      },
      indigo: {
        border: 'border-indigo-500 dark:border-indigo-400',
        bg: 'bg-indigo-50 dark:bg-indigo-900/20',
        text: 'text-indigo-600 dark:text-indigo-400',
        badge: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-200'
      },
      teal: {
        border: 'border-teal-500 dark:border-teal-400',
        bg: 'bg-teal-50 dark:bg-teal-900/20',
        text: 'text-teal-600 dark:text-teal-400',
        badge: 'bg-teal-100 dark:bg-teal-900/30 text-teal-800 dark:text-teal-200'
      }
    };
    return colors[color] || colors.green;
  };

  const getLevelIcon = (level) => {
    if (level === 'Expert' || level === 'Advanced') return <FaTrophy className="w-3 h-3" />;
    if (level === 'Intermediate' || level === 'Experienced') return <FaStar className="w-3 h-3" />;
    return <FaHeart className="w-3 h-3" />;
  };

  const colorClasses = getColorClasses(activity.color);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: delay + index * 0.1 }}
      whileHover={{ 
        y: -8, 
        scale: 1.02,
        transition: { duration: 0.3 }
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group cursor-pointer"
    >
      <div className={`relative bg-white dark:bg-secondary-800 rounded-3xl p-6 shadow-lg border-2 ${colorClasses.border} hover:shadow-2xl transition-all duration-300 min-h-[400px] flex flex-col ${colorClasses.bg}`}>
        {/* Header */}
        <div className="flex items-center space-x-4 mb-6">
          <div className={`w-16 h-16 rounded-2xl ${colorClasses.bg} flex items-center justify-center text-3xl`}>
            {activity.icon}
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-secondary-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300 mb-2">
              {activity.name}
            </h3>
            <div className="flex items-center space-x-3">
              <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${colorClasses.badge}`}>
                {getLevelIcon(activity.level)}
                <span>{activity.level}</span>
              </div>
              <div className="flex items-center space-x-1 text-secondary-500 dark:text-secondary-400 text-xs">
                <FaClock size={10} />
                <span>{activity.frequency}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-secondary-600 dark:text-secondary-300 mb-6 leading-relaxed flex-1">
          {activity.description}
        </p>

        {/* Highlights */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-secondary-900 dark:text-white mb-3 flex items-center space-x-2">
            <FaStar className={`w-4 h-4 ${colorClasses.text}`} />
            <span>Key Highlights:</span>
          </h4>
          <ul className="space-y-2">
            {activity.highlights.slice(0, 3).map((highlight, idx) => (
              <motion.li
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: delay + index * 0.1 + idx * 0.1 }}
                className="flex items-start space-x-2 text-sm text-secondary-600 dark:text-secondary-300"
              >
                <div className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ${colorClasses.text.replace('text-', 'bg-')}`} />
                <span>{highlight}</span>
              </motion.li>
            ))}
            {activity.highlights.length > 3 && (
              <li className="text-xs text-secondary-500 dark:text-secondary-400 italic">
                +{activity.highlights.length - 3} more highlights
              </li>
            )}
          </ul>
        </div>

        {/* Benefits */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-secondary-900 dark:text-white mb-3 flex items-center space-x-2">
            <FaLightbulb className={`w-4 h-4 ${colorClasses.text}`} />
            <span>Benefits:</span>
          </h4>
          <div className="flex flex-wrap gap-2">
            {activity.benefits.map((benefit, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: delay + index * 0.1 + idx * 0.05 }}
                className={`px-2 py-1 rounded-full text-xs font-medium ${colorClasses.badge}`}
              >
                {benefit}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Hover Effect Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 bg-primary-600/5 dark:bg-primary-400/5 rounded-3xl pointer-events-none"
        />

        {/* Floating Elements */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0 }}
          className="absolute top-4 right-4"
        >
          <div className="bg-white dark:bg-secondary-800 rounded-full p-2 shadow-lg border border-secondary-200 dark:border-secondary-700">
            <div className={`w-3 h-3 rounded-full ${colorClasses.text.replace('text-', 'bg-')}`} />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ActivityCard;
