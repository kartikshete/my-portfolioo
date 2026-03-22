import { motion } from 'framer-motion';
import { skillCategories } from '../data/skills';

const Skills = () => {
    return (
        <section id="skills" className="py-24 md:pl-24 lg:pl-64 relative overflow-hidden">
            {/* Background Blob */}
            <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />

            <div className="max-w-7xl mx-auto px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-heading font-black mb-4">
                        Technical <span className="text-primary italic">Expertise</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl">
                        A power-focused showcase of the technologies I use to build scalable, AI-driven solutions.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {skillCategories.map((category, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="glass-card p-10 rounded-[2.5rem] hover:border-primary/30 transition-all group shadow-2xl relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-primary/10 transition-all" />
                            
                            <h3 className="text-2xl font-heading font-bold mb-8 flex items-center gap-4 relative z-10">
                                <span className="text-primary/40 group-hover:text-primary transition-colors">/</span>
                                {category.title}
                            </h3>

                            <div className="grid grid-cols-2 gap-4 relative z-10">
                                {category.skills.map((skill, sIdx) => {
                                    const Icon = skill.icon;
                                    return (
                                        <div
                                            key={sIdx}
                                            className="flex flex-col items-center gap-3 p-5 glass-card !bg-white/[0.02] rounded-3xl hover:!bg-white/5 transition-all border-white/5 hover:border-primary/20 group/skill"
                                        >
                                            <Icon className={`text-4xl ${skill.color} group-hover/skill:scale-110 transition-transform drop-shadow-xl`} />
                                            <span className="text-[10px] font-black uppercase tracking-[0.1em] text-gray-500 group-hover/skill:text-white transition-colors">
                                                {skill.name}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
