import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Activity, ChevronLeft, ChevronRight } from 'lucide-react';

const projectsData = [
  {
    title: 'Plane Crash Dashboard',
    description: 'Interactive, multi-page Power BI dashboard revealing global aviation safety patterns by analyzing 1,078+ historical aviation accidents across 114 countries.',
    tech: ['Power BI', 'Power Query', 'DAX'],
    category: 'Data Analytics',
    github: 'https://github.com/Anishraj277',
    demo: '#',
    images: ['/project/crash1.png', '/project/crash2.png', '/project/crash3.png'],
    featured: true
  },
  {
    title: 'Infectious Disease Analysis',
    description: 'Excel dashboard analyzing California infectious disease data (2001-2015) to identify high-risk regions, trends, and seasonality patterns with automated KPIs.',
    tech: ['Excel', 'Pivot Tables', 'Data Cleaning'],
    category: 'Data Analytics',
    github: 'https://github.com/Anishraj277',
    demo: '#',
    images: ['/project/disease1.png'],
    featured: false
  },
  {
    title: 'Event Reminder Application',
    description: 'Multi-threaded Java application for creating and managing scheduled reminders with zero delay, utilizing java.util.concurrent and event-driven styling logic.',
    tech: ['Java', 'Multithreading', 'OOP'],
    category: 'Software Engineering',
    github: 'https://github.com/Anishraj277',
    demo: '#',
    images: ['https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80'],
    featured: false
  }
];

const categories = ['All', 'Data Analytics', 'Software Engineering'];

const ProjectCard = ({ project }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const hasMultipleImages = project.images.length > 1;

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prevIndex) => 
      prevIndex === project.images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? project.images.length - 1 : prevIndex - 1
    );
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className="glass-card rounded-2xl border border-slate-700/50 overflow-hidden group flex flex-col relative shadow-xl hover:shadow-[0_8px_30px_rgba(99,102,241,0.2)]"
    >
      {/* Image Section */}
      <div className="h-56 relative overflow-hidden bg-slate-800">
        <AnimatePresence mode="wait">
          <motion.img 
            key={currentImageIndex}
            src={project.images[currentImageIndex]} 
            alt={`${project.title} screenshot ${currentImageIndex + 1}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full h-full object-cover transition-transform duration-500 opacity-70 group-hover:opacity-100" 
          />
        </AnimatePresence>
        
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/20 to-transparent pointer-events-none"></div>
        
        {project.featured && (
          <div className="absolute top-4 left-4 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg shadow-blue-500/20 z-20 pointer-events-none">
            <Activity className="w-3 h-3" /> Featured
          </div>
        )}

        {/* Carousel Controls */}
        {hasMultipleImages && (
          <>
            <button 
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white p-1.5 rounded-full backdrop-blur-sm transition-all z-20 opacity-0 group-hover:opacity-100"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white p-1.5 rounded-full backdrop-blur-sm transition-all z-20 opacity-0 group-hover:opacity-100"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            
            {/* Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
              {project.images.map((_, idx) => (
                <div 
                  key={idx} 
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === currentImageIndex ? 'w-4 bg-indigo-500' : 'w-1.5 bg-white/50'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Content Section */}
      <div className="p-6 flex flex-col flex-grow relative z-10 -mt-6 rounded-t-2xl bg-gradient-to-b from-[#0f172a]/95 to-[#0f172a]">
        <div className="mb-4">
          <span className="text-indigo-400 text-xs font-bold uppercase tracking-wider mb-2 block">{project.category}</span>
          <h3 className="text-xl font-bold text-white leading-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-300">
            {project.title}
          </h3>
        </div>
        
        <p className="text-sm text-slate-400 leading-relaxed mb-6 flex-grow">
          {project.description}
        </p>
        
        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((item, i) => (
            <span key={i} className="text-[11px] font-semibold text-slate-300 bg-slate-800/80 border border-slate-700 px-2.5 py-1 rounded-md">
              {item}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 mt-auto">
          <a href={project.demo} onClick={(e) => project.demo === '#' && e.preventDefault()} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90 text-white text-sm font-bold py-2.5 rounded-lg transition-opacity shadow-lg shadow-indigo-500/20">
            <ExternalLink className="w-4 h-4" /> Live Demo
          </a>
          <a href={project.github} onClick={(e) => project.github === '#' && e.preventDefault()} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-bold py-2.5 rounded-lg border border-slate-700 transition-colors">
            <Github className="w-4 h-4" /> Source Code
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const [activeTab, setActiveTab] = useState('All');

  const filteredProjects = projectsData.filter(project => 
    activeTab === 'All' ? true : project.category === activeTab
  );

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-slate-900/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="section-title">
            Featured <span className="text-gradient">Projects</span>
          </h2>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeTab === cat
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700/50 hover:text-white border border-slate-700/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;
