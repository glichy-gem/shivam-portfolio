import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaMapMarkerAlt, FaBriefcase } from 'react-icons/fa';

const Timeline = ({ items = [], type = 'experience' }) => {
  if (!items || items.length === 0) {
    return <div className="text-center text-secondary-600 dark:text-secondary-300">No data available</div>;
  }

  return (
    <div className="relative">
      {/* Timeline line */}
      <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-secondary-300 dark:from-primary-400 dark:to-secondary-600"></div>
      
      <div className="space-y-12">
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="relative flex items-start space-x-8"
          >
            {/* Timeline dot */}
            <div className="relative z-10 flex-shrink-0">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.2 + 0.3 }}
                className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl shadow-lg ${
                  item.color === 'primary' 
                    ? 'bg-primary-500 text-white' 
                    : 'bg-secondary-500 dark:bg-secondary-400 text-white dark:text-secondary-900'
                }`}
              >
                {item.icon}
              </motion.div>
              
              {/* Pulse animation */}
              <motion.div
                initial={{ scale: 0, opacity: 1 }}
                whileInView={{ scale: 1.5, opacity: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: index * 0.2 + 0.5 }}
                className={`absolute inset-0 rounded-full border-2 ${
                  item.color === 'primary' 
                    ? 'border-primary-500' 
                    : 'border-secondary-500 dark:border-secondary-400'
                }`}
              />
            </div>

            {/* Content card */}
            <motion.div
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className="flex-1 bg-white dark:bg-secondary-800 rounded-2xl p-8 shadow-lg border border-secondary-200 dark:border-secondary-700 hover:shadow-xl transition-shadow duration-300"
            >
              {/* Header */}
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <div className="flex items-center space-x-4 text-primary-600 dark:text-primary-400">
                    <div className="flex items-center space-x-1">
                      <FaBriefcase size={16} />
                      <span className="font-semibold">{item.company}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <FaMapMarkerAlt size={14} />
                      <span className="text-sm">{item.location}</span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 lg:mt-0 text-right">
                  <div className="flex items-center space-x-1 text-secondary-600 dark:text-secondary-300 mb-1">
                    <FaCalendarAlt size={14} />
                    <span className="text-sm font-medium">{item.period}</span>
                  </div>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                    item.color === 'primary'
                      ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                      : 'bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300'
                  }`}>
                    {item.type}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-secondary-600 dark:text-secondary-300 mb-6 text-lg">
                {item.description}
              </p>

              {/* Responsibilities */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-secondary-900 dark:text-white mb-4">
                  Key Responsibilities:
                </h4>
                <ul className="space-y-2">
                  {item.responsibilities.map((responsibility, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.2 + idx * 0.1 }}
                      className="flex items-start space-x-3 text-secondary-600 dark:text-secondary-300"
                    >
                      <span className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                        item.color === 'primary' 
                          ? 'bg-primary-500' 
                          : 'bg-secondary-500 dark:bg-secondary-400'
                      }`} />
                      <span>{responsibility}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-secondary-900 dark:text-white mb-4">
                  Technologies Used:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {item.technologies.map((tech, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.2 + idx * 0.05 }}
                      whileHover={{ scale: 1.05 }}
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        item.color === 'primary'
                          ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                          : 'bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300'
                      } hover:shadow-md transition-all duration-200`}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              {item.achievements && (
                <div>
                  <h4 className="text-lg font-semibold text-secondary-900 dark:text-white mb-4">
                    Key Achievements:
                  </h4>
                  <ul className="space-y-2">
                    {item.achievements.map((achievement, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.2 + idx * 0.1 }}
                        className="flex items-start space-x-3 text-secondary-600 dark:text-secondary-300"
                      >
                        <span className="text-yellow-500 mt-1">🏆</span>
                        <span>{achievement}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
