import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock, FaCheckCircle, FaRobot, FaComments } from 'react-icons/fa';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { contactInfo, contactMethods } from '../../data/contact';
import ContactForm from '../ui/ContactForm';
import SocialLinks from '../ui/SocialLinks';

const Contact = () => {
  const [ref, , hasIntersected] = useIntersectionObserver();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const contactDetails = [
    {
      icon: FaEnvelope,
      label: "Email",
      value: contactInfo.email,
      href: `mailto:${contactInfo.email}`,
      color: "text-red-600 dark:text-red-400",
      bgColor: "bg-red-100 dark:bg-red-900/30"
    },
    {
      icon: FaPhone,
      label: "Phone",
      value: contactInfo.phone,
      href: `tel:${contactInfo.phone}`,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-100 dark:bg-blue-900/30"
    },
    {
      icon: FaMapMarkerAlt,
      label: "Location",
      value: contactInfo.location,
      href: `https://maps.google.com/?q=${encodeURIComponent(contactInfo.location)}`,
      color: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-100 dark:bg-green-900/30"
    },
    {
      icon: FaClock,
      label: "Response Time",
      value: contactInfo.responseTime,
      href: null,
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-100 dark:bg-purple-900/30"
    }
  ];

  return (
    <section ref={ref} className="section-padding min-h-screen bg-gradient-to-b from-white to-secondary-50 dark:from-secondary-900 dark:to-secondary-800">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={hasIntersected ? "visible" : "hidden"}
          className="max-w-7xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
              Get In Touch
            </h2>
            <p className="text-xl text-secondary-600 dark:text-secondary-300 max-w-3xl mx-auto mb-8">
              Ready to collaborate, discuss opportunities, or just have a chat about AI/ML? 
              I'd love to hear from you!
            </p>
            
            {/* Availability Badge */}
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200 rounded-full">
              <FaCheckCircle className="w-4 h-4" />
              <span className="font-medium">{contactInfo.availability}</span>
            </div>
          </motion.div>

          {/* AI Chatbot Highlight */}
          <motion.div variants={itemVariants} className="mb-16">
            <div className="bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 rounded-3xl p-8 border border-primary-200 dark:border-primary-700">
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", damping: 20, stiffness: 300 }}
                  className="inline-flex items-center justify-center w-20 h-20 bg-primary-600 rounded-full mb-6"
                >
                  <FaRobot className="w-10 h-10 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
                  🤖 Try Our AI Assistant!
                </h3>
                <p className="text-secondary-600 dark:text-secondary-300 mb-6 max-w-2xl mx-auto">
                  Get instant answers about my work, discuss project requirements, 
                  or schedule a meeting. Our AI assistant is available 24/7 and 
                  can help you connect with me faster!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <div className="flex items-center space-x-2 text-primary-600 dark:text-primary-400">
                    <FaComments className="w-5 h-5" />
                    <span className="font-medium">Click the chat icon →</span>
                  </div>
                  <div className="flex items-center space-x-2 text-green-600 dark:text-green-400">
                    <FaCheckCircle className="w-4 h-4" />
                    <span className="text-sm">Available now</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Details */}
          <motion.div variants={itemVariants} className="mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactDetails.map((detail, index) => (
                <motion.div
                  key={detail.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="text-center p-6 rounded-2xl bg-white/50 dark:bg-secondary-800/50 backdrop-blur-sm border border-secondary-200 dark:border-secondary-700 hover:shadow-lg transition-all duration-300"
                >
                  <div className={`inline-flex items-center justify-center w-16 h-16 ${detail.bgColor} rounded-full mb-4`}>
                    <detail.icon className={`w-8 h-8 ${detail.color}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-2">
                    {detail.label}
                  </h3>
                  {detail.href ? (
                    <a
                      href={detail.href}
                      className={`text-sm ${detail.color} hover:underline transition-colors duration-300`}
                    >
                      {detail.value}
                    </a>
                  ) : (
                    <p className={`text-sm ${detail.color}`}>
                      {detail.value}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Contact Form */}
            <motion.div variants={itemVariants}>
              <div className="bg-white dark:bg-secondary-800 rounded-3xl p-8 shadow-lg border border-secondary-200 dark:border-secondary-700">
                <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mb-6">
                  Send Me a Message
                </h3>
                <ContactForm />
              </div>
            </motion.div>

            {/* Contact Methods */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mb-6">
                  Other Ways to Connect
                </h3>
                <div className="space-y-4">
                  {contactMethods.map((method, index) => (
                    <motion.a
                      key={method.title}
                      href={method.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, x: 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      whileHover={{ x: 5 }}
                      className="group flex items-center p-4 bg-white dark:bg-secondary-800 rounded-2xl border border-secondary-200 dark:border-secondary-700 hover:border-primary-300 dark:hover:border-primary-600 transition-all duration-300 hover:shadow-md"
                    >
                      <div className={`flex-shrink-0 w-12 h-12 ${method.bgColor} rounded-xl flex items-center justify-center mr-4`}>
                        <method.icon className={`w-6 h-6 ${method.color}`} />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-secondary-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                          {method.title}
                        </h4>
                        <p className="text-sm text-secondary-600 dark:text-secondary-300">
                          {method.description}
                        </p>
                      </div>
                      <div className="text-primary-600 dark:text-primary-400 font-medium group-hover:underline">
                        {method.action}
                      </div>
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Social Links */}
          <motion.div variants={itemVariants} className="mb-16">
            <h3 className="text-3xl font-bold text-center text-secondary-900 dark:text-white mb-12">
              Connect With Me
            </h3>
            <SocialLinks layout="grid" showDescriptions={true} />
          </motion.div>

          {/* Call to Action */}
          <motion.div 
            variants={itemVariants}
            className="text-center bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 rounded-3xl p-8 border border-primary-200 dark:border-primary-700"
          >
            <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
              Ready to Start Something Amazing?
            </h3>
            <p className="text-secondary-600 dark:text-secondary-300 mb-6 max-w-2xl mx-auto">
              Whether you have a project in mind, want to collaborate, or just want to discuss the latest in AI/ML, 
              I'm excited to connect and explore opportunities together!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="mailto:shivam.yadav@example.com"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors duration-300"
              >
                <FaEnvelope className="w-5 h-5 mr-2" />
                Send Email
              </motion.a>
              <motion.a
                href="https://linkedin.com/in/shivamyadavv"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white font-medium rounded-lg transition-all duration-300"
              >
                Connect on LinkedIn
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
