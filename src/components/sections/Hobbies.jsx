import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaRunning, FaPenFancy, FaMountain, FaBrain, FaFilter, FaHeart, FaUsers, FaRocket } from 'react-icons/fa';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { sportsData, hobbiesData, personalStats } from '../../data/hobbies';
import ActivityCard from '../ui/ActivityCard';
import Button from '../ui/Button';

const Hobbies = () => {
  const [ref, isIntersecting, hasIntersected] = useIntersectionObserver();
  const [activeCategory, setActiveCategory] = useState('All');

  const allActivities = [
    ...sportsData.map(activity => ({ ...activity, type: 'Sports' })),
    ...hobbiesData.map(activity => ({ ...activity, type: 'Hobbies' }))
  ];

  const filteredActivities = activeCategory === 'All' 
    ? allActivities 
    : allActivities.filter(activity => activity.type === activeCategory);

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

  const highlights = [
    {
      icon: FaHeart,
      title: "Work-Life Balance",
      description: "Believes in maintaining a healthy balance between professional work and personal interests"
    },
    {
      icon: FaUsers,
      title: "Community Building",
      description: "Active in sports clubs and tech communities, fostering connections and collaboration"
    },
    {
      icon: FaRocket,
      title: "Continuous Growth",
      description: "Always learning and improving, both in professional skills and personal hobbies"
    }
  ];

  return (
    <section ref={ref} className="section-padding min-h-screen bg-gradient-to-b from-secondary-50 to-white dark:from-secondary-800 dark:to-secondary-900">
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
              Sports & Hobbies
            </h2>
            <p className="text-xl text-secondary-600 dark:text-secondary-300 max-w-3xl mx-auto">
              Beyond coding, I'm passionate about sports, outdoor adventures, and continuous learning through various personal interests
            </p>
          </motion.div>

          {/* Personal Stats */}
          <motion.div variants={itemVariants} className="mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {personalStats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="text-center p-6 rounded-2xl bg-white/50 dark:bg-secondary-800/50 backdrop-blur-sm border border-secondary-200 dark:border-secondary-700 hover:shadow-lg transition-all duration-300"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-full mb-4">
                    <div className="text-2xl">{stat.icon}</div>
                  </div>
                  <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                    {stat.count}
                  </div>
                  <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-2">
                    {stat.label}
                  </h3>
                  <p className="text-sm text-secondary-600 dark:text-secondary-300">
                    {stat.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Filter Section */}
          <motion.div variants={itemVariants} className="mb-12">
            <div className="flex items-center justify-center mb-8">
              <FaFilter className="w-5 h-5 text-primary-600 dark:text-primary-400 mr-3" />
              <h3 className="text-xl font-semibold text-secondary-900 dark:text-white">
                Explore My Interests
              </h3>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory('All')}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeCategory === 'All'
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-white dark:bg-secondary-800 text-secondary-600 dark:text-secondary-300 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 border border-secondary-200 dark:border-secondary-700'
                }`}
              >
                All Activities
              </motion.button>
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory('Sports')}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center space-x-2 ${
                  activeCategory === 'Sports'
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-white dark:bg-secondary-800 text-secondary-600 dark:text-secondary-300 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 border border-secondary-200 dark:border-secondary-700'
                }`}
              >
                <FaRunning size={16} />
                <span>Sports</span>
              </motion.button>
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory('Hobbies')}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center space-x-2 ${
                  activeCategory === 'Hobbies'
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-white dark:bg-secondary-800 text-secondary-600 dark:text-secondary-300 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 border border-secondary-200 dark:border-secondary-700'
                }`}
              >
                <FaPenFancy size={16} />
                <span>Hobbies</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Activities Grid */}
          <motion.div 
            variants={containerVariants}
            className="mb-16"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredActivities.map((activity, index) => (
                <motion.div
                  key={`${activity.type}-${activity.id}`}
                  variants={itemVariants}
                  layout
                >
                  <ActivityCard
                    activity={activity}
                    type={activity.type}
                    index={index}
                    delay={0}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* No Results Message */}
          {filteredActivities.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-semibold text-secondary-900 dark:text-white mb-2">
                No Activities Found
              </h3>
              <p className="text-secondary-600 dark:text-secondary-300">
                No activities match the selected category. Try selecting a different filter.
              </p>
            </motion.div>
          )}

          {/* Highlights Section */}
          <motion.div variants={itemVariants} className="mb-16">
            <h3 className="text-3xl font-bold text-center text-secondary-900 dark:text-white mb-12">
              Why These Activities Matter
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ y: -5 }}
                  className="text-center p-6 rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 border border-primary-200 dark:border-primary-700 hover:shadow-lg transition-all duration-300"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-full mb-4">
                    <highlight.icon className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                  </div>
                  <h4 className="text-xl font-semibold text-secondary-900 dark:text-white mb-3">
                    {highlight.title}
                  </h4>
                  <p className="text-secondary-600 dark:text-secondary-300">
                    {highlight.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div 
            variants={itemVariants}
            className="text-center bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 rounded-3xl p-8 border border-primary-200 dark:border-primary-700"
          >
            <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
              Let's Connect Over Shared Interests!
            </h3>
            <p className="text-secondary-600 dark:text-secondary-300 mb-6 max-w-2xl mx-auto">
              Whether you're interested in discussing AI/ML projects, playing a game of chess, 
              or planning the next trekking adventure, I'd love to connect and share experiences!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="primary"
                size="lg"
                onClick={() => {
                  const contactSection = document.getElementById('contact');
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                Let's Connect
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => {
                  window.open('https://github.com/shivamyadavv', '_blank');
                }}
              >
                View My Work
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hobbies;
