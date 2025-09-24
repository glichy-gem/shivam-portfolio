import React from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaGithub, FaLinkedin, FaArrowDown } from 'react-icons/fa';
import Button from '../ui/Button';
import ScrollIndicator from '../ui/ScrollIndicator';
import GlitchText from '../ui/GlitchText';
import TechParticles from '../ui/TechParticles';

const Hero = () => {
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

  const techStack = ['Python', 'React', 'TensorFlow', 'Azure', 'LLMs', 'Node.js'];

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-secondary-900 dark:via-secondary-800 dark:to-secondary-900 overflow-hidden">
      <TechParticles />
      <div className="container-custom section-padding relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto"
        >
          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6xl font-bold mb-4"
          >
            <GlitchText className="gradient-text font-mono">
              Shivam Yadav
            </GlitchText>
          </motion.h1>

          {/* Title */}
          <motion.h2
            variants={itemVariants}
            className="text-xl md:text-2xl text-secondary-600 dark:text-secondary-300 mb-6"
          >
            AI/ML Engineer • Full-Stack Developer
          </motion.h2>

          {/* Tech Stack */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-3 mb-8"
          >
            {techStack.map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="px-3 py-1 bg-white dark:bg-secondary-800 border border-primary-200 dark:border-primary-700 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors duration-300"
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>

          {/* Brief Description */}
          <motion.p
            variants={itemVariants}
            className="text-base text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto mb-12"
          >
            Building intelligent solutions at Unisys • <span className="font-semibold text-primary-600 dark:text-primary-400">60% efficiency improvements</span> achieved • 
            <span className="font-semibold text-primary-600 dark:text-primary-400"> AI Hackathon Winner 2023</span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={containerVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <motion.div variants={itemVariants}>
              <Button
                variant="primary"
                size="lg"
                className="flex items-center gap-2 group"
              >
                <FaDownload className="group-hover:animate-bounce" />
                Download Resume
              </Button>
            </motion.div>
            <motion.div variants={itemVariants}>
              <Button
                variant="secondary"
                size="lg"
                className="flex items-center gap-2"
                onClick={() => {
                  const skillsProjectsSection = document.getElementById('skills-projects');
                  if (skillsProjectsSection) {
                    skillsProjectsSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                View My Work
                <FaArrowDown className="group-hover:animate-bounce" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center space-x-6 mb-8"
          >
            <motion.a
              href="https://github.com/shivamyadavv"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3, scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 bg-white dark:bg-secondary-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 border border-secondary-200 dark:border-secondary-700"
            >
              <FaGithub className="w-6 h-6 text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-300" />
            </motion.a>
            <motion.a
              href="https://linkedin.com/in/shivamyadavv"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3, scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 bg-white dark:bg-secondary-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 border border-secondary-200 dark:border-secondary-700"
            >
              <FaLinkedin className="w-6 h-6 text-secondary-700 dark:text-secondary-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-300" />
            </motion.a>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div variants={itemVariants}>
            <ScrollIndicator />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;