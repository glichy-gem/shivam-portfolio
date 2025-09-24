import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaBrain, FaTrophy, FaRocket, FaCheckCircle } from 'react-icons/fa';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import Button from '../ui/Button';
import HolographicCard from '../ui/HolographicCard';
import GlitchText from '../ui/GlitchText';

const About = () => {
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

  const achievements = [
    {
      icon: FaTrophy,
      title: "AI Hackathon Winner 2023",
      description: "1st place with multi-modal AI solution"
    },
    {
      icon: FaRocket,
      title: "60% Efficiency Improvement",
      description: "Led development of Legal & Student Companions"
    },
    {
      icon: FaBrain,
      title: "Top Intern Award",
      description: "Recognized at Unisys for outstanding performance"
    },
    {
      icon: FaCheckCircle,
      title: "Azure AI Engineer Certified",
      description: "Microsoft & Databricks certifications"
    }
  ];

  const coreExpertise = [
    {
      category: "AI/ML",
      skills: ["TensorFlow", "PyTorch", "LLMs", "Computer Vision", "NLP"],
      description: "Building intelligent systems and models"
    },
    {
      category: "Full-Stack",
      skills: ["React", "Node.js", "Python", "Azure", "MongoDB"],
      description: "End-to-end web application development"
    },
    {
      category: "Cloud & DevOps",
      skills: ["Azure", "AWS", "Docker", "Kubernetes", "CI/CD"],
      description: "Scalable cloud infrastructure and deployment"
    }
  ];

  return (
    <section ref={ref} className="section-padding min-h-screen bg-white dark:bg-secondary-900">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={hasIntersected ? "visible" : "hidden"}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-6">
              <GlitchText className="font-mono">About Me</GlitchText>
            </h2>
            <p className="text-lg text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto">
              AI/ML Engineer passionate about solving complex problems through technology
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Bio & Achievements */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="bg-white dark:bg-secondary-800 rounded-2xl p-8 shadow-lg border border-secondary-200 dark:border-secondary-700 hover:shadow-xl transition-all duration-300">
                <h3 className="text-xl font-bold text-secondary-900 dark:text-white mb-4">
                  Professional Summary
                </h3>
                <p className="text-secondary-600 dark:text-secondary-300 leading-relaxed mb-6">
                  Associate Software Engineer at Unisys with expertise in AI/ML development, 
                  full-stack web applications, and cloud solutions. Passionate about creating 
                  intelligent systems that solve real-world problems and drive business value.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm">
                    Problem Solver
                  </span>
                  <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm">
                    Tech Leader
                  </span>
                  <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm">
                    Innovation Driven
                  </span>
                </div>
              </div>

              {/* Key Achievements */}
              <div>
                <h3 className="text-xl font-bold text-secondary-900 dark:text-white mb-6">
                  Key Achievements
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {achievements.map((achievement, index) => (
                    <motion.div
                      key={achievement.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-start space-x-3 p-4 bg-white dark:bg-secondary-800 rounded-xl border border-secondary-200 dark:border-secondary-700 hover:shadow-md transition-shadow duration-300"
                    >
                      <div className="flex-shrink-0 w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center">
                        <achievement.icon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-secondary-900 dark:text-white text-sm">
                          {achievement.title}
                        </h4>
                        <p className="text-xs text-secondary-600 dark:text-secondary-300">
                          {achievement.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Core Expertise */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-xl font-bold text-secondary-900 dark:text-white mb-6">
                Core Expertise
              </h3>
              {coreExpertise.map((expertise, index) => (
                <motion.div
                  key={expertise.category}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white dark:bg-secondary-800 rounded-xl p-6 border border-secondary-200 dark:border-secondary-700 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center">
                      <FaCode className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-secondary-900 dark:text-white">
                        {expertise.category}
                      </h4>
                      <p className="text-sm text-secondary-600 dark:text-secondary-300">
                        {expertise.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {expertise.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-1 bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300 rounded text-xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Call to Action */}
          <motion.div 
            variants={itemVariants}
            className="text-center bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 rounded-2xl p-8 border border-primary-200 dark:border-primary-700"
          >
            <h3 className="text-xl font-bold text-secondary-900 dark:text-white mb-4">
              Ready to Build Something Amazing?
            </h3>
            <p className="text-secondary-600 dark:text-secondary-300 mb-6">
              Let's discuss how I can help solve your technical challenges and drive innovation.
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
                Get In Touch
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
                View My Work
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;