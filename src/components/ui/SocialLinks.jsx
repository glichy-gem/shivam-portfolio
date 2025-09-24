import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaGithub, 
  FaLinkedin, 
  FaTwitter, 
  FaEnvelope, 
  FaMedium, 
  FaGlobe,
  FaExternalLinkAlt
} from 'react-icons/fa';
import { socialLinks } from '../../data/contact';

const SocialLinks = ({ layout = 'grid', showDescriptions = true }) => {
  const iconMap = {
    FaGithub,
    FaLinkedin,
    FaTwitter,
    FaEnvelope,
    FaMedium,
    FaGlobe
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  if (layout === 'grid') {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {socialLinks.map((social, index) => {
          const IconComponent = iconMap[social.icon];
          return (
            <motion.a
              key={social.name}
              variants={itemVariants}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -5, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group p-6 bg-white dark:bg-secondary-800 rounded-2xl border-2 border-secondary-200 dark:border-secondary-700 hover:border-primary-300 dark:hover:border-primary-600 transition-all duration-300 hover:shadow-lg"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center group-hover:bg-primary-200 dark:group-hover:bg-primary-900/50 transition-colors duration-300">
                    <IconComponent className={`w-6 h-6 text-primary-600 dark:text-primary-400 ${social.color}`} />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-secondary-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                    {social.name}
                  </h3>
                  {showDescriptions && (
                    <p className="text-sm text-secondary-600 dark:text-secondary-300 truncate">
                      {social.description}
                    </p>
                  )}
                </div>
                <FaExternalLinkAlt className="w-4 h-4 text-secondary-400 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300" />
              </div>
              <div className="text-sm text-primary-600 dark:text-primary-400 font-medium group-hover:underline">
                Visit Profile
              </div>
            </motion.a>
          );
        })}
      </motion.div>
    );
  }

  // Horizontal layout for footer or compact display
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="flex flex-wrap justify-center gap-4"
    >
      {socialLinks.map((social, index) => {
        const IconComponent = iconMap[social.icon];
        return (
          <motion.a
            key={social.name}
            variants={itemVariants}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -3, scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className={`group p-3 bg-white dark:bg-secondary-800 rounded-full border-2 border-secondary-200 dark:border-secondary-700 hover:border-primary-300 dark:hover:border-primary-600 transition-all duration-300 hover:shadow-lg ${social.color}`}
            title={social.description}
          >
            <IconComponent className="w-6 h-6 text-secondary-600 dark:text-secondary-300 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300" />
          </motion.a>
        );
      })}
    </motion.div>
  );
};

export default SocialLinks;
