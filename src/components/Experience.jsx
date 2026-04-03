import { motion } from 'framer-motion';
import { useState } from 'react';
import { experiences } from '../data/experience';

const Experience = () => {
    const [selectedExp, setSelectedExp] = useState(0);

    return (
        <section id="experience" className="py-24 md:pl-24 lg:pl-64 relative overflow-hidden bg-dark-lighter/50">
            {/* Background Blob */}
            <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />

            <div className="max-w-7xl mx-auto px-8">
                <div className="flex flex-col mb-12">
                    <h2 className="text-4xl md:text-5xl font-heading font-black mb-4">
                        Professional <span className="text-primary italic">Journey</span>
                    </h2>
                    <p className="text-gray-400 max-w-xl">
                        A power-focused retrospective on my industry contributions and technical growth.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 glass-card border-white/5 rounded-[3rem] p-8 md:p-12 shadow-2xl relative overflow-hidden">
                    {/* Sidebar Tabs */}
                    <div className="flex flex-col space-y-4">
                        {experiences.map((exp, idx) => (
                            <button
                                key={idx}
                                onClick={() => setSelectedExp(idx)}
                                className={`
                                    w-full text-left px-8 py-5 rounded-2xl text-lg font-black tracking-tight transition-all
                                    ${selectedExp === idx
                                        ? 'bg-primary text-black shadow-amber-xl'
                                        : 'text-gray-500 hover:bg-white/5 hover:text-white'
                                    }
                                `}
                            >
                                {exp.company}
                            </button>
                        ))}
                    </div>

                    {/* Content Display */}
                    <motion.div
                        key={selectedExp}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4 }}
                        className="space-y-6 pt-4 md:pt-0"
                    >
                        <div className="space-y-4">
                            <div>
                                <h3 className="text-3xl font-heading font-black text-white leading-tight">
                                    {experiences[selectedExp].title}
                                </h3>
                                <p className="text-primary font-bold text-lg">@ {experiences[selectedExp].company}</p>
                            </div>
                            <p className="text-gray-500 text-xs font-black tracking-[0.2em] uppercase">
                                {experiences[selectedExp].duration} • {experiences[selectedExp].location}
                            </p>
                        </div>

                        <p className="text-gray-400 text-lg leading-relaxed font-medium">
                            {experiences[selectedExp].description}
                        </p>

                        <div className="flex flex-wrap gap-2 pt-4">
                            {experiences[selectedExp].skills.map((skill, idx) => (
                                <span key={idx} className="px-4 py-1.5 bg-white/5 rounded-full text-xs font-black uppercase tracking-widest text-gray-400 border border-white/5">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
