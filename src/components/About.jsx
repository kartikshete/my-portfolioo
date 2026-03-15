import { motion } from 'framer-motion';
import { FiTarget, FiBox, FiCpu, FiTrendingUp } from 'react-icons/fi';

const About = () => {
    const essentials = [
        { label: 'Full Name', value: 'Kartik Shete', icon: FiBox },
        { label: 'Age', value: '21 Years', icon: FiTarget },
        { label: 'Status', value: 'Building AI', icon: FiCpu },
        { label: 'Focus', value: 'Generative AI', icon: FiTrendingUp },
    ];

    return (
        <section id="about" className="py-24 md:pl-24 lg:pl-64">
            <div className="max-w-7xl mx-auto px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    {/* Left: Essentials Grid */}
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="grid grid-cols-2 gap-4"
                    >
                        {essentials.map((item, idx) => (
                            <div key={idx} className="glass-card p-6 rounded-3xl group hover:border-primary/50 transition-all border-white/5 shadow-2xl">
                                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                                    <item.icon size={20} />
                                </div>
                                <p className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-1">{item.label}</p>
                                <p className="text-lg font-bold text-white tracking-tight">{item.value}</p>
                            </div>
                        ))}
                        <div className="col-span-2 glass-card p-8 rounded-3xl mt-4 border-primary/20 bg-primary/5">
                            <h3 className="text-primary font-bold mb-2">My Mission</h3>
                            <p className="text-gray-300 leading-relaxed">
                                To revolutionize the digital landscape by integrating cutting-edge AI technologies into scalable, user-centric applications that solve real-world problems.
                            </p>
                        </div>
                    </motion.div>

                    {/* Right: Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-6 lg:pt-4"
                    >
                        <h2 className="text-4xl md:text-5xl font-heading font-black">
                            Merging <span className="text-primary italic">Creativity</span> <br /> 
                            with Intelligence.
                        </h2>
                        
                        <p className="text-gray-400 text-lg leading-relaxed">
                            I am a Full Stack Developer specialized in the MERN stack and Generative AI. With a deep passion for innovation, I build architectures that aren't just functional, but forward-thinking.
                        </p>

                        <p className="text-gray-400 text-lg leading-relaxed">
                            My journey began with a curiosity for how data moves through the web, and it evolved into a mission to make that movement smarter. Whether it's a custom LLM integration or a high-performance SaaS platform, I deliver excellence.
                        </p>

                        <div className="flex items-center gap-8 pt-4">
                            <div>
                                <p className="text-3xl font-black text-white">20+</p>
                                <p className="text-sm text-gray-500 font-bold uppercase tracking-widest">Projects Done</p>
                            </div>
                            <div className="w-px h-12 bg-white/10" />
                            <div>
                                <p className="text-3xl font-black text-white">10+</p>
                                <p className="text-sm text-gray-500 font-bold uppercase tracking-widest">AI Tools Built</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
