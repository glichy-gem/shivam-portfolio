import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaCalendarAlt, FaBuilding, FaCheckCircle, FaStar } from 'react-icons/fa';

const AchievementCard = ({ achievement, index, delay = 0 }) => {
  const [isHovered, setIsHovered] = useState(false);

  const getTypeConfig = (type) => {
    const configs = {
      "Award": {
        color: "border-yellow-500 dark:border-yellow-400",
        bgColor: "bg-yellow-50 dark:bg-yellow-900/20",
        iconColor: "text-yellow-600 dark:text-yellow-400",
        badgeColor: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200"
      },
      "Certification": {
        color: "border-blue-500 dark:border-blue-400",
        bgColor: "bg-blue-50 dark:bg-blue-900/20",
        iconColor: "text-blue-600 dark:text-blue-400",
        badgeColor: "bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200"
      },
      "Achievement": {
        color: "border-green-500 dark:border-green-400",
        bgColor: "bg-green-50 dark:bg-green-900/20",
        iconColor: "text-green-600 dark:text-green-400",
        badgeColor: "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200"
      },
      "Recognition": {
        color: "border-purple-500 dark:border-purple-400",
        bgColor: "bg-purple-50 dark:bg-purple-900/20",
        iconColor: "text-purple-600 dark:text-purple-400",
        badgeColor: "bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-200"
      }
    };
    return configs[type] || configs["Achievement"];
  };

  const typeConfig = getTypeConfig(achievement.type);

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
      <div className={`relative bg-white dark:bg-secondary-800 rounded-3xl p-8 shadow-lg border-2 ${typeConfig.color} hover:shadow-2xl transition-all duration-300 min-h-[400px] flex flex-col ${typeConfig.bgColor}`}>
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className={`w-16 h-16 rounded-2xl ${typeConfig.bgColor} flex items-center justify-center text-3xl`}>
              {achievement.icon}
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${typeConfig.badgeColor}`}>
                  {achievement.type}
                </span>
                {achievement.verified && (
                  <div className="flex items-center space-x-1 text-green-600 dark:text-green-400">
                    <FaCheckCircle size={12} />
                    <span className="text-xs font-medium">Verified</span>
                  </div>
                )}
              </div>
              <h3 className="text-xl font-bold text-secondary-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                {achievement.title}
              </h3>
            </div>
          </div>
          
          {/* Rating stars for awards */}
          {achievement.type === "Award" && (
            <div className="flex space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <FaStar 
                  key={star}
                  className={`w-4 h-4 ${star <= 5 ? 'text-yellow-500' : 'text-secondary-300 dark:text-secondary-600'}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Issuer and Date */}
        <div className="flex items-center space-x-4 mb-4 text-sm text-secondary-600 dark:text-secondary-300">
          <div className="flex items-center space-x-1">
            <FaBuilding size={12} />
            <span className="font-medium">{achievement.issuer}</span>
          </div>
          <div className="flex items-center space-x-1">
            <FaCalendarAlt size={12} />
            <span>{achievement.date}</span>
          </div>
          {achievement.certificate && (
            <span className="px-2 py-1 bg-secondary-200 dark:bg-secondary-700 rounded text-xs font-mono">
              {achievement.certificate}
            </span>
          )}
        </div>

        {/* Description */}
        <p className="text-secondary-600 dark:text-secondary-300 mb-6 leading-relaxed flex-1">
          {achievement.description}
        </p>

        {/* Key Details */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-secondary-900 dark:text-white mb-3">
            Key Highlights:
          </h4>
          <ul className="space-y-2">
            {achievement.details.slice(0, 3).map((detail, idx) => (
              <motion.li
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: delay + index * 0.1 + idx * 0.1 }}
                className="flex items-start space-x-2 text-sm text-secondary-600 dark:text-secondary-300"
              >
                <div className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ${typeConfig.iconColor.replace('text-', 'bg-')}`} />
                <span>{detail}</span>
              </motion.li>
            ))}
            {achievement.details.length > 3 && (
              <li className="text-xs text-secondary-500 dark:text-secondary-400 italic">
                +{achievement.details.length - 3} more highlights
              </li>
            )}
          </ul>
        </div>

        {/* Impact */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-secondary-900 dark:text-white mb-2">
            Impact:
          </h4>
          <p className="text-sm text-secondary-600 dark:text-secondary-300 italic">
            {achievement.impact}
          </p>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-2">
          {achievement.skills.slice(0, 4).map((skill, idx) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: delay + index * 0.1 + idx * 0.05 }}
              className="px-2 py-1 bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300 rounded text-xs"
            >
              {skill}
            </motion.span>
          ))}
          {achievement.skills.length > 4 && (
            <span className="px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded text-xs">
              +{achievement.skills.length - 4}
            </span>
          )}
        </div>

        {/* Hover Effect Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 bg-primary-600/5 dark:bg-primary-400/5 rounded-3xl pointer-events-none"
        />

        {/* Floating Action */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0 }}
          className="absolute top-4 right-4"
        >
          <div className="bg-white dark:bg-secondary-800 rounded-full p-2 shadow-lg border border-secondary-200 dark:border-secondary-700">
            <FaExternalLinkAlt className="w-4 h-4 text-primary-600 dark:text-primary-400" />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default AchievementCard;
