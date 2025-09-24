import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaCertificate, FaAward, FaStar, FaFilter, FaMedal, FaRocket, FaUsers } from 'react-icons/fa';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { achievementsData, achievementTypes } from '../../data/achievements';
import AchievementCard from '../ui/AchievementCard';
import Button from '../ui/Button';

const Achievements = () => {
  const [ref, isIntersecting, hasIntersected] = useIntersectionObserver();
  const [selectedType, setSelectedType] = useState('All');

  const filteredAchievements = selectedType === 'All' 
    ? achievementsData 
    : achievementsData.filter(achievement => achievement.type === selectedType);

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

  const stats = [
    {
      icon: FaTrophy,
      number: "6+",
      label: "Awards & Achievements",
      description: "Recognition for excellence"
    },
    {
      icon: FaCertificate,
      number: "2",
      label: "Professional Certifications",
      description: "Microsoft Azure & Databricks"
    },
    {
      icon: FaMedal,
      number: "1st",
      label: "Place Winner",
      description: "AI Hackathon 2023"
    },
    {
      icon: FaRocket,
      number: "60%",
      label: "Efficiency Improvement",
      description: "Project impact achieved"
    }
  ];

  const highlights = [
    {
      icon: FaTrophy,
      title: "Competition Winner",
      description: "Won 1st place in AI Hackathon 2023 with innovative multi-modal AI solution"
    },
    {
      icon: FaUsers,
      title: "Team Recognition",
      description: "Received Top Intern Award and Technical Excellence recognition from Unisys"
    },
    {
      icon: FaCertificate,
      title: "Industry Certifications",
      description: "Microsoft Azure AI Engineer Associate and Databricks Certified Data Engineer"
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
              Achievements & Certifications
            </h2>
            <p className="text-xl text-secondary-600 dark:text-secondary-300 max-w-3xl mx-auto">
              Recognition for excellence in AI/ML development, technical leadership, and innovative problem-solving
            </p>
          </motion.div>

          {/* Stats Overview */}
          <motion.div variants={itemVariants} className="mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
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
                    <stat.icon className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                    {stat.number}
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
                Filter by Type
              </h3>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedType('All')}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedType === 'All'
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-white dark:bg-secondary-800 text-secondary-600 dark:text-secondary-300 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 border border-secondary-200 dark:border-secondary-700'
                }`}
              >
                All Achievements
              </motion.button>
              {achievementTypes.map((type, index) => (
                <motion.button
                  key={type.type}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: (index + 1) * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedType(type.type)}
                  className={`px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center space-x-2 ${
                    selectedType === type.type
                      ? 'bg-primary-600 text-white shadow-lg'
                      : 'bg-white dark:bg-secondary-800 text-secondary-600 dark:text-secondary-300 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 border border-secondary-200 dark:border-secondary-700'
                  }`}
                >
                  <span>{type.icon}</span>
                  <span>{type.type}s</span>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Achievements Grid */}
          <motion.div 
            variants={containerVariants}
            className="mb-16"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredAchievements.map((achievement, index) => (
                <motion.div
                  key={achievement.id}
                  variants={itemVariants}
                  layout
                >
                  <AchievementCard
                    achievement={achievement}
                    index={index}
                    delay={0}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* No Results Message */}
          {filteredAchievements.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-semibold text-secondary-900 dark:text-white mb-2">
                No Achievements Found
              </h3>
              <p className="text-secondary-600 dark:text-secondary-300">
                No achievements match the selected filter. Try selecting a different type.
              </p>
            </motion.div>
          )}

          {/* Highlights Section */}
          <motion.div variants={itemVariants} className="mb-16">
            <h3 className="text-3xl font-bold text-center text-secondary-900 dark:text-white mb-12">
              Key Highlights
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
              Impressed by These Achievements?
            </h3>
            <p className="text-secondary-600 dark:text-secondary-300 mb-6 max-w-2xl mx-auto">
              These recognitions reflect my commitment to excellence and continuous learning. 
              I'm excited to bring this same level of dedication and expertise to new challenges and opportunities!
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
                Let's Discuss Opportunities
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => {
                  const skillsSection = document.getElementById('skills');
                  if (skillsSection) {
                    skillsSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                View My Skills
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
