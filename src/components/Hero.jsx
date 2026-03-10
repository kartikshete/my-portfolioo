import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiDownload, FiCode, FiSmartphone, FiDatabase } from 'react-icons/fi';

const TypeWriter = ({ words }) => {
    const [index, setIndex] = useState(0);
    const [subIndex, setSubIndex] = useState(0);
    const [reverse, setReverse] = useState(false);
    const [blink, setBlink] = useState(true);

    // typeWriter
    useEffect(() => {
        if (subIndex === words[index].length + 1 && !reverse) {
            setTimeout(() => setReverse(true), 2000);
            return;
        }

        if (subIndex === 0 && reverse) {
            setReverse(false);
            setIndex((prev) => (prev + 1) % words.length);
            return;
        }

        const timeout = setTimeout(() => {
            setSubIndex((prev) => prev + (reverse ? -1 : 1));
        }, Math.max(reverse ? 75 : subIndex === words[index].length ? 1000 : 150, parseInt(Math.random() * 200)));

        return () => clearTimeout(timeout);
    }, [subIndex, index, reverse]);

    // blinker
    useEffect(() => {
        const timeout2 = setTimeout(() => {
            setBlink((prev) => !prev);
        }, 500);
        return () => clearTimeout(timeout2);
    }, [blink]);

    return (
        <span className="text-primary amber-glow">
            {`${words[index].substring(0, subIndex)}${blink ? "|" : " "}`}
        </span>
    );
};

const Hero = () => {
    const roles = ["Full Stack Developer", "AI/ML Enthusiast", "UI/UX Designer", "Software Engineer"];

    return (
        <section id="home" className="min-h-screen relative flex items-center justify-center overflow-hidden md:pl-24 lg:pl-64">
            {/* Background Elements */}
            <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[120px] animate-slow-pulse" />
            <div className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] bg-secondary/10 rounded-full blur-[100px] animate-bounce-slow opacity-50" />
            
            <div className="max-w-5xl mx-auto px-8 w-full z-10 py-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-6"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-primary/20 text-primary text-xs font-bold uppercase tracking-[0.2em]">
                        <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
                        Available for new projects
                    </div>

                    <h1 className="text-6xl md:text-8xl font-heading font-black leading-[0.9] tracking-tighter">
                        Hi, I'm <br />
                        <span className="gradient-text tracking-tighter">Kartik Shete</span>
                    </h1>

                    <div className="text-2xl md:text-4xl font-heading font-bold text-slate-300">
                        I am a <TypeWriter words={roles} />
                    </div>

                    <p className="text-gray-400 text-lg md:text-xl max-w-2xl leading-relaxed font-medium">
                        Crafting high-performance web applications and AI-driven solutions that push the boundaries of digital experience. Based in India, working globally.
                    </p>

                    <div className="flex flex-wrap gap-5 pt-4">
                        <a
                            href="#projects"
                            className="px-8 py-4 bg-primary hover:bg-secondary text-black font-black rounded-xl transition-all shadow-amber-xl hover:-translate-y-1 flex items-center gap-2 group"
                        >
                            Explore Work <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a
                            href="#contact"
                            className="px-8 py-4 glass-card hover:bg-white/5 text-white font-bold rounded-xl transition-all border-white/10 hover:-translate-y-1"
                        >
                            Get in Touch
                        </a>
                    </div>
                </motion.div>

                {/* Quick Info Grid */}
                <motion.div 
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-20"
                >
                    {[
                        { icon: FiCode, label: "Tech Stack", value: "MERN + AI" },
                        { icon: FiSmartphone, label: "Experience", value: "2+ Years" },
                        { icon: FiDatabase, label: "Location", value: "Maharashtra, India" }
                    ].map((item, idx) => (
                        <div key={idx} className="glass-card p-6 rounded-2xl flex items-center gap-4 group hover:border-primary/30 transition-colors">
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                <item.icon size={24} />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">{item.label}</p>
                                <p className="text-lg font-bold text-white">{item.value}</p>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
