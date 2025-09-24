import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaRocket, FaTrophy, FaEye, FaFilter } from 'react-icons/fa';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { projectsData, projectCategories } from '../../data/projects';
import ProjectCard from '../ui/ProjectCard';
import ProjectModal from '../ui/ProjectModal';
import ProjectFilter from '../ui/ProjectFilter';
import Button from '../ui/Button';

const Projects = () => {
  const [ref, isIntersecting, hasIntersected] = useIntersectionObserver();
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') {
      return projectsData;
    }
    return projectsData.filter(project => project.category === activeCategory);
  }, [activeCategory]);

  const handleProjectClick = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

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
      icon: FaCode,
      number: "6+",
      label: "Projects",
      description: "AI/ML solutions"
    },
    {
      icon: FaRocket,
      number: "95%",
      label: "Success Rate",
      description: "Project completion"
    },
    {
      icon: FaTrophy,
      number: "1st",
      label: "Place Winner",
      description: "AI Hackathon 2023"
    },
    {
      icon: FaEye,
      number: "10K+",
      label: "Queries Handled",
      description: "In production"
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
              Featured Projects
            </h2>
            <p className="text-xl text-secondary-600 dark:text-secondary-300 max-w-3xl mx-auto">
              Explore my portfolio of AI/ML projects, from innovative chatbots to enterprise solutions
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
                Filter by Category
              </h3>
            </div>
            <ProjectFilter
              categories={projectCategories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
          </motion.div>

          {/* Projects Grid */}
          <motion.div 
            variants={containerVariants}
            className="mb-16"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  variants={itemVariants}
                  layout
                >
                  <ProjectCard
                    project={project}
                    onClick={handleProjectClick}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* No Projects Message */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-semibold text-secondary-900 dark:text-white mb-2">
                No Projects Found
              </h3>
              <p className="text-secondary-600 dark:text-secondary-300">
                No projects match the selected category. Try selecting a different filter.
              </p>
            </motion.div>
          )}

          {/* Call to Action */}
          <motion.div 
            variants={itemVariants}
            className="text-center bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 rounded-3xl p-8 border border-primary-200 dark:border-primary-700"
          >
            <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
              Interested in Collaborating?
            </h3>
            <p className="text-secondary-600 dark:text-secondary-300 mb-6 max-w-2xl mx-auto">
              I'm always excited to work on new projects and explore innovative AI/ML solutions. 
              Let's discuss how we can create something amazing together!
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
                Let's Collaborate
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => {
                  window.open('https://github.com/shivamyadavv', '_blank');
                }}
              >
                View All Projects
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  );
};

export default Projects;
