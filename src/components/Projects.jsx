import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '../data/projects';
import { FiArrowRight, FiGithub, FiExternalLink } from 'react-icons/fi';

const ProjectCard = ({ project }) => {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4 }}
            className="group relative flex flex-col glass-card rounded-3xl border-white/5 overflow-hidden hover:border-primary/30 transition-all shadow-2xl"
        >
            {/* Image Section */}
            <div className="relative aspect-video overflow-hidden">
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent opacity-60" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full border border-white/10">
                    <span className="text-[10px] font-black uppercase tracking-widest text-primary">{project.category}</span>
                </div>

                {/* Hover Actions */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20">
                    <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noreferrer"
                        className="p-3 bg-white/10 backdrop-blur-xl rounded-full text-white hover:bg-primary hover:text-black transition-all"
                    >
                        <FiGithub size={20} />
                    </a>
                    <a 
                        href={project.link} 
                        target="_blank" 
                        rel="noreferrer"
                        className="p-3 bg-white/10 backdrop-blur-xl rounded-full text-white hover:bg-primary hover:text-black transition-all"
                    >
                        <FiExternalLink size={20} />
                    </a>
                </div>
            </div>

            {/* Content Section */}
            <div className="p-6 space-y-3 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-gray-400 text-sm line-clamp-2 leading-relaxed">
                    {project.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-2 mt-auto">
                    {project.tech.slice(0, 3).map((t, idx) => (
                        <span key={idx} className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter bg-white/5 px-2 py-0.5 rounded border border-white/5">
                            {t}
                        </span>
                    ))}
                    {project.tech.length > 3 && <span className="text-[10px] font-bold text-gray-500">+{project.tech.length - 3}</span>}
                </div>
            </div>
        </motion.div>
    );
};

const Projects = () => {
    const categories = ['All', 'AI Bots', 'Management System', 'Utilities', 'Educational'];
    const [activeFilter, setActiveFilter] = useState('All');

    const filteredProjects = activeFilter === 'All' 
        ? projects 
        : projects.filter(p => p.category.includes(activeFilter) || activeFilter === p.category);

    return (
        <section id="projects" className="py-24 md:pl-24 lg:pl-64 bg-dark-lighter/30">
            <div className="max-w-7xl mx-auto px-8">
                {/* Section Header */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
                    <div className="space-y-4">
                        <h2 className="text-4xl md:text-5xl font-heading font-black">
                            Selected <span className="text-primary italic">Works</span>
                        </h2>
                        <p className="text-gray-400 max-w-xl">
                            A curated collection of my most impactful projects, ranging from AI agents to enterprise-grade management systems.
                        </p>
                    </div>

                    {/* Filter Tabs */}
                    <div className="flex flex-wrap gap-2 bg-dark p-1 rounded-2xl border border-white/5">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveFilter(cat)}
                                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                                    activeFilter === cat 
                                    ? 'bg-primary text-black' 
                                    : 'text-gray-500 hover:text-white'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Projects Grid */}
                <motion.div 
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                >
                    <AnimatePresence>
                        {filteredProjects.slice(0, 12).map((project) => (
                            <ProjectCard key={project.id} project={project} />
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* View More Call to Action */}
                <div className="mt-16 flex justify-center">
                    <a 
                        href="https://github.com/kartik-shete" 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center gap-3 px-8 py-4 glass-card rounded-2xl hover:border-primary transition-all text-sm font-bold uppercase tracking-widest"
                    >
                        View Repository on GitHub <FiGithub size={18} />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Projects;
