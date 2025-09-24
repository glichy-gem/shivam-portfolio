import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaGraduationCap, FaRocket, FaChartLine } from 'react-icons/fa';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { experienceData, educationData } from '../../data/experience';
import Timeline from '../ui/Timeline';
import Button from '../ui/Button';

const Experience = () => {
  const [ref, isIntersecting, hasIntersected] = useIntersectionObserver();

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
      icon: FaBriefcase,
      number: "2+",
      label: "Years Experience",
      description: "Building AI solutions"
    },
    {
      icon: FaRocket,
      number: "60%",
      label: "Efficiency Gain",
      description: "Legal & Student Companions"
    },
    {
      icon: FaChartLine,
      number: "15+",
      label: "Projects Delivered",
      description: "AI/ML implementations"
    },
    {
      icon: FaGraduationCap,
      number: "Top",
      label: "Intern Award",
      description: "Unisys 2024"
    }
  ];

  return (
    <section ref={ref} className="section-padding min-h-screen bg-gradient-to-b from-secondary-50 to-white dark:from-secondary-800 dark:to-secondary-900">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={hasIntersected ? "visible" : "hidden"}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
              Experience & Education
            </h2>
            <p className="text-xl text-secondary-600 dark:text-secondary-300 max-w-3xl mx-auto">
              My journey in AI/ML engineering, from passionate intern to building impactful solutions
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

          {/* Experience Timeline */}
          <motion.div variants={itemVariants} className="mb-16">
            <div className="flex items-center mb-12">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center">
                  <FaBriefcase className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-secondary-900 dark:text-white">
                  Professional Experience
                </h3>
              </div>
              <div className="flex-1 h-px bg-gradient-to-r from-primary-500 to-transparent ml-6"></div>
            </div>
            
            <Timeline items={experienceData} type="experience" />
          </motion.div>

          {/* Education Timeline */}
          <motion.div variants={itemVariants} className="mb-16">
            <div className="flex items-center mb-12">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-secondary-500 dark:bg-secondary-400 rounded-full flex items-center justify-center">
                  <FaGraduationCap className="w-6 h-6 text-white dark:text-secondary-900" />
                </div>
                <h3 className="text-3xl font-bold text-secondary-900 dark:text-white">
                  Education
                </h3>
              </div>
              <div className="flex-1 h-px bg-gradient-to-r from-secondary-500 dark:from-secondary-400 to-transparent ml-6"></div>
            </div>
            
            <Timeline items={educationData} type="education" />
          </motion.div>

          {/* Call to Action */}
          <motion.div 
            variants={itemVariants}
            className="text-center bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 rounded-3xl p-8 border border-primary-200 dark:border-primary-700"
          >
            <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
              Interested in My Experience?
            </h3>
            <p className="text-secondary-600 dark:text-secondary-300 mb-6 max-w-2xl mx-auto">
              I'm always excited to discuss new opportunities and share insights about AI/ML development. 
              Let's connect and explore how we can work together!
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
                  const projectsSection = document.getElementById('projects');
                  if (projectsSection) {
                    projectsSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                View My Projects
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
