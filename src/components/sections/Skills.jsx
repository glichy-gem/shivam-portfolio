import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaBrain, FaCloud, FaDatabase, FaTools } from 'react-icons/fa';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';

const Skills = () => {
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

  const skillCategories = [
    {
      icon: FaBrain,
      title: "AI/ML",
      color: "from-purple-500 to-purple-600",
      skills: [
        { name: "Python", level: 95 },
        { name: "TensorFlow", level: 90 },
        { name: "PyTorch", level: 85 },
        { name: "LLMs", level: 88 },
        { name: "Computer Vision", level: 82 }
      ]
    },
    {
      icon: FaCode,
      title: "Full-Stack",
      color: "from-blue-500 to-blue-600",
      skills: [
        { name: "React", level: 92 },
        { name: "Node.js", level: 88 },
        { name: "JavaScript", level: 90 },
        { name: "TypeScript", level: 80 },
        { name: "REST APIs", level: 85 }
      ]
    },
    {
      icon: FaCloud,
      title: "Cloud & DevOps",
      color: "from-green-500 to-green-600",
      skills: [
        { name: "Azure", level: 90 },
        { name: "AWS", level: 75 },
        { name: "Docker", level: 85 },
        { name: "Kubernetes", level: 70 },
        { name: "CI/CD", level: 80 }
      ]
    },
    {
      icon: FaDatabase,
      title: "Data & Backend",
      color: "from-orange-500 to-orange-600",
      skills: [
        { name: "MongoDB", level: 85 },
        { name: "PostgreSQL", level: 80 },
        { name: "Redis", level: 75 },
        { name: "Apache Spark", level: 70 },
        { name: "Databricks", level: 85 }
      ]
    }
  ];

  const SkillBar = ({ skill, index, delay }) => (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: delay + index * 0.1 }}
      className="mb-4"
    >
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-secondary-900 dark:text-white">
          {skill.name}
        </span>
        <span className="text-sm text-secondary-600 dark:text-secondary-300">
          {skill.level}%
        </span>
      </div>
      <div className="w-full bg-secondary-200 dark:bg-secondary-700 rounded-full h-2">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: delay + index * 0.1 }}
          className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full"
        />
      </div>
    </motion.div>
  );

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
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-6">
              Technical Skills
            </h2>
            <p className="text-lg text-secondary-600 dark:text-secondary-300 max-w-2xl mx-auto">
              Core competencies and technologies I work with to build innovative solutions
            </p>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                variants={itemVariants}
                className="bg-white dark:bg-secondary-800 rounded-2xl p-6 shadow-lg border border-secondary-200 dark:border-secondary-700 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center`}>
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-secondary-900 dark:text-white">
                    {category.title}
                  </h3>
                </div>
                
                <div className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <SkillBar
                      key={skill.name}
                      skill={skill}
                      index={skillIndex}
                      delay={categoryIndex * 0.2}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Technology Highlights */}
          <motion.div 
            variants={itemVariants}
            className="mt-16 text-center bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 rounded-2xl p-8 border border-primary-200 dark:border-primary-700"
          >
            <h3 className="text-xl font-bold text-secondary-900 dark:text-white mb-4">
              What Makes Me Different
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-3">
                  <FaBrain className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                </div>
                <h4 className="font-semibold text-secondary-900 dark:text-white mb-2">
                  AI-First Approach
                </h4>
                <p className="text-sm text-secondary-600 dark:text-secondary-300">
                  Building intelligent systems that learn and adapt
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-3">
                  <FaTools className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                </div>
                <h4 className="font-semibold text-secondary-900 dark:text-white mb-2">
                  Full-Stack Expertise
                </h4>
                <p className="text-sm text-secondary-600 dark:text-secondary-300">
                  End-to-end development from AI models to user interfaces
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-3">
                  <FaCloud className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                </div>
                <h4 className="font-semibold text-secondary-900 dark:text-white mb-2">
                  Cloud-Native
                </h4>
                <p className="text-sm text-secondary-600 dark:text-secondary-300">
                  Scalable, production-ready solutions on modern cloud platforms
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;