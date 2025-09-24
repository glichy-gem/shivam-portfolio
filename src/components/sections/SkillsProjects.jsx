import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaBrain, FaCloud, FaRocket, FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import HolographicCard from '../ui/HolographicCard';
import GlitchText from '../ui/GlitchText';

const SkillsProjects = () => {
  const [ref, isIntersecting, hasIntersected] = useIntersectionObserver();
  const [hoveredProject, setHoveredProject] = useState(null);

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

  const featuredProjects = [
    {
      id: 1,
      title: "Legal & Student Companions",
      description: "AI-powered document processing system with 60% efficiency improvement",
      impact: "60% efficiency boost",
      techStack: ["Python", "Azure Cognitive Search", "LLMs", "FastAPI", "React"],
      category: "AI/ML",
      icon: FaBrain,
      color: "from-purple-500 to-purple-600",
      demo: "#",
      github: "#"
    },
    {
      id: 2,
      title: "Multi-Modal AI System",
      description: "Hackathon-winning solution combining computer vision and NLP",
      impact: "1st Place Winner",
      techStack: ["TensorFlow", "OpenCV", "Python", "Flask", "JavaScript"],
      category: "AI/ML",
      icon: FaRocket,
      color: "from-blue-500 to-blue-600",
      demo: "#",
      github: "#"
    },
    {
      id: 3,
      title: "Cloud-Native Web App",
      description: "Scalable full-stack application with real-time features",
      impact: "Production Ready",
      techStack: ["React", "Node.js", "MongoDB", "Docker", "Azure"],
      category: "Full-Stack",
      icon: FaCloud,
      color: "from-green-500 to-green-600",
      demo: "#",
      github: "#"
    }
  ];

  const techCategories = [
    {
      name: "AI/ML",
      icon: FaBrain,
      color: "from-purple-500 to-purple-600",
      skills: ["Python", "TensorFlow", "LLMs", "Computer Vision", "NLP"]
    },
    {
      name: "Full-Stack",
      icon: FaCode,
      color: "from-blue-500 to-blue-600",
      skills: ["React", "Node.js", "JavaScript", "TypeScript", "APIs"]
    },
    {
      name: "Cloud & DevOps",
      icon: FaCloud,
      color: "from-green-500 to-green-600",
      skills: ["Azure", "Docker", "Kubernetes", "CI/CD", "MongoDB"]
    }
  ];

  return (
    <section ref={ref} className="section-padding min-h-screen bg-gradient-to-b from-white to-secondary-50 dark:from-secondary-900 dark:to-secondary-800">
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
              <GlitchText className="font-mono">Skills & Projects</GlitchText>
            </h2>
            <p className="text-lg text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto">
              Technical expertise in action - Building intelligent solutions that solve real problems
            </p>
          </motion.div>

          {/* Featured Projects */}
          <motion.div variants={itemVariants} className="mb-16">
            <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mb-8 text-center">
              Featured Projects
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ y: -10, scale: 1.05 }}
                  onHoverStart={() => setHoveredProject(project.id)}
                  onHoverEnd={() => setHoveredProject(null)}
                >
                  <div className="bg-white dark:bg-secondary-800 rounded-2xl p-6 h-full shadow-lg border border-secondary-200 dark:border-secondary-700 hover:shadow-xl transition-all duration-300 hover:border-primary-300 dark:hover:border-primary-600">
                    {/* Project Header */}
                    <div className="flex items-center space-x-3 mb-4">
                      <div className={`w-12 h-12 bg-gradient-to-r ${project.color} rounded-xl flex items-center justify-center`}>
                        <project.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-secondary-900 dark:text-white">
                          {project.title}
                        </h4>
                        <span className="text-xs px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full">
                          {project.category}
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-secondary-600 dark:text-secondary-300 mb-4">
                      {project.description}
                    </p>

                    {/* Impact Badge */}
                    <div className="mb-4">
                      <span className="inline-flex items-center px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full text-xs font-medium">
                        <FaRocket className="w-3 h-3 mr-1" />
                        {project.impact}
                      </span>
                    </div>

                    {/* Tech Stack */}
                    <div className="mb-4">
                      <h5 className="text-xs font-semibold text-secondary-700 dark:text-secondary-300 mb-2">
                        Tech Stack:
                      </h5>
                      <div className="flex flex-wrap gap-1">
                        {project.techStack.map((tech, techIndex) => (
                          <motion.span
                            key={tech}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: techIndex * 0.1 }}
                            className="px-2 py-1 bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300 rounded text-xs"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-2">
                      <motion.a
                        href={project.demo}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg text-xs font-medium transition-colors duration-300"
                      >
                        <FaExternalLinkAlt className="w-3 h-3" />
                        <span>Demo</span>
                      </motion.a>
                      <motion.a
                        href={project.github}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-secondary-600 hover:bg-secondary-700 text-white rounded-lg text-xs font-medium transition-colors duration-300"
                      >
                        <FaGithub className="w-3 h-3" />
                        <span>Code</span>
                      </motion.a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Tech Stack Overview */}
          <motion.div variants={itemVariants} className="mb-16">
            <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mb-8 text-center">
              Core Technologies
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {techCategories.map((category, index) => (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ y: -5 }}
                  className="bg-white dark:bg-secondary-800 rounded-xl p-6 border border-secondary-200 dark:border-secondary-700 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <div className={`w-10 h-10 bg-gradient-to-r ${category.color} rounded-lg flex items-center justify-center`}>
                      <category.icon className="w-5 h-5 text-white" />
                    </div>
                    <h4 className="font-bold text-secondary-900 dark:text-white">
                      {category.name}
                    </h4>
                  </div>
                  <div className="space-y-2">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: skillIndex * 0.1 }}
                        className="flex items-center space-x-2"
                      >
                        <div className="w-2 h-2 bg-primary-500 rounded-full" />
                        <span className="text-sm text-secondary-600 dark:text-secondary-300">
                          {skill}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div 
            variants={itemVariants}
            className="text-center bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 rounded-2xl p-8 border border-primary-200 dark:border-primary-700"
          >
            <h3 className="text-xl font-bold text-secondary-900 dark:text-white mb-4">
              Ready to Build Something Amazing?
            </h3>
            <p className="text-secondary-600 dark:text-secondary-300 mb-6">
              Let's discuss how I can help solve your technical challenges with AI/ML and full-stack solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors duration-300"
              >
                Start a Project
              </motion.a>
              <motion.a
                href="https://github.com/shivamyadavv"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center px-6 py-3 border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white font-medium rounded-lg transition-all duration-300"
              >
                <FaGithub className="w-4 h-4 mr-2" />
                View on GitHub
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsProjects;
