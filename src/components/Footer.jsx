import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaGithub, 
  FaLinkedin, 
  FaTwitter, 
  FaMedium, 
  FaEnvelope, 
  FaHeart,
  FaArrowUp,
  FaMapMarkerAlt,
  FaPhone,
  FaExternalLinkAlt
} from 'react-icons/fa';
import { footerData, footerStats } from '../data/footer';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const iconMap = {
    FaGithub,
    FaLinkedin,
    FaTwitter,
    FaMedium,
    FaEnvelope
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

  return (
    <footer className="bg-secondary-900 dark:bg-secondary-950 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-primary-600"></div>
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="relative z-10">
        {/* Stats Section */}
        <div className="border-b border-secondary-700">
          <div className="container-custom py-12">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8"
            >
              {footerStats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  variants={itemVariants}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold text-primary-400 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-lg font-semibold text-white mb-1">
                    {stat.label}
                  </div>
                  <div className="text-sm text-secondary-300">
                    {stat.description}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="container-custom py-16">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
          >
            {/* Personal Info */}
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-4">
                  {footerData.personalInfo.name}
                </h3>
                <p className="text-lg text-primary-400 mb-4">
                  {footerData.personalInfo.title}
                </p>
                <p className="text-secondary-300 mb-6 leading-relaxed">
                  {footerData.personalInfo.description}
                </p>
                
                {/* Contact Info */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 text-secondary-300">
                    <FaMapMarkerAlt className="w-4 h-4 text-primary-400" />
                    <span>{footerData.personalInfo.location}</span>
                  </div>
                  <div className="flex items-center space-x-3 text-secondary-300">
                    <FaEnvelope className="w-4 h-4 text-primary-400" />
                    <a 
                      href={`mailto:${footerData.personalInfo.email}`}
                      className="hover:text-white transition-colors duration-300"
                    >
                      {footerData.personalInfo.email}
                    </a>
                  </div>
                  <div className="flex items-center space-x-3 text-secondary-300">
                    <FaPhone className="w-4 h-4 text-primary-400" />
                    <a 
                      href={`tel:${footerData.personalInfo.phone}`}
                      className="hover:text-white transition-colors duration-300"
                    >
                      {footerData.personalInfo.phone}
                    </a>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-4">Connect With Me</h4>
                <div className="flex space-x-4">
                  {footerData.socialLinks.map((social, index) => {
                    const IconComponent = iconMap[social.icon];
                    return (
                      <motion.a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -3, scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className={`p-3 bg-secondary-800 hover:bg-secondary-700 rounded-full transition-all duration-300 ${social.color}`}
                        title={social.name}
                      >
                        <IconComponent className="w-5 h-5" />
                      </motion.a>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div variants={itemVariants}>
              <h4 className="text-lg font-semibold text-white mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {footerData.quickLinks.map((link, index) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-secondary-300 hover:text-white transition-colors duration-300 flex items-center group"
                    >
                      <span className="mr-2 text-primary-400 group-hover:mr-3 transition-all duration-300">→</span>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div variants={itemVariants}>
              <h4 className="text-lg font-semibold text-white mb-6">Services</h4>
              <ul className="space-y-3">
                {footerData.services.map((service, index) => (
                  <li key={service} className="text-secondary-300">
                    • {service}
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-secondary-700">
          <div className="container-custom py-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center space-x-2 text-secondary-300 mb-4 md:mb-0">
                <span>&copy; 2024 {footerData.personalInfo.name}</span>
                <span>•</span>
                <span>Made with</span>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <FaHeart className="w-4 h-4 text-red-500" />
                </motion.div>
                <span>and React</span>
              </div>
              
              {/* Technology Tags */}
              <div className="flex flex-wrap gap-2 mb-4 md:mb-0">
                {footerData.technologies.slice(0, 6).map((tech, index) => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-secondary-800 text-secondary-300 text-xs rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Scroll to Top Button */}
              <motion.button
                onClick={scrollToTop}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 rounded-full transition-colors duration-300"
              >
                <FaArrowUp className="w-4 h-4" />
                <span className="text-sm">Back to Top</span>
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
