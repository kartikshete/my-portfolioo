import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiGithub, FiLinkedin, FiExternalLink } from 'react-icons/fi';

const Contact = () => {
    const contactMethods = [
        { 
            icon: FiMail, 
            label: 'Email', 
            value: 'kartikshete608@gmail.com', 
            href: 'mailto:kartikshete608@gmail.com',
            color: 'bg-blue-500/10 text-blue-500'
        },
        { 
            icon: FiPhone, 
            label: 'Phone', 
            value: '+91 9322692678', 
            href: 'tel:+919322692678',
            color: 'bg-green-500/10 text-green-500'
        },
        { 
            icon: FiLinkedin, 
            label: 'LinkedIn', 
            value: 'kartik-shete', 
            href: 'https://www.linkedin.com/in/kartik-shete-a61831321',
            color: 'bg-blue-600/10 text-blue-600'
        },
        { 
            icon: FiGithub, 
            label: 'GitHub', 
            value: '@kartik-shete', 
            href: 'https://github.com/kartik-shete',
            color: 'bg-white/10 text-white'
        },
    ];

    return (
        <section id="contact" className="py-24 md:pl-24 lg:pl-64">
            <div className="max-w-7xl mx-auto px-8">
                <div className="flex flex-col items-center text-center mb-16 space-y-4">
                    <h2 className="text-4xl md:text-6xl font-heading font-black">
                        Let's <span className="text-primary italic">Connect</span>.
                    </h2>
                    <p className="text-gray-400 max-w-xl text-lg">
                        I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {contactMethods.map((method, idx) => (
                        <motion.a
                            key={idx}
                            href={method.href}
                            target="_blank"
                            rel="noreferrer"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="glass-card p-8 rounded-3xl group hover:border-primary/50 transition-all flex flex-col items-center text-center"
                        >
                            <div className={`w-16 h-16 rounded-2xl ${method.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                                <method.icon size={28} />
                            </div>
                            <p className="text-xs text-gray-500 uppercase tracking-widest font-black mb-1">{method.label}</p>
                            <p className="text-white font-bold break-all">{method.value}</p>
                            <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest">
                                Visit <FiExternalLink size={14} />
                            </div>
                        </motion.a>
                    ))}
                </div>

                <div className="mt-24 p-12 glass-card rounded-[3rem] border-primary/20 bg-primary/[0.02] relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -mr-32 -mt-32" />
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                        <div>
                            <h3 className="text-3xl font-black mb-2">Have a project in mind?</h3>
                            <p className="text-gray-400">Let's build something extraordinary together.</p>
                        </div>
                        <a 
                            href="mailto:kartikshete608@gmail.com"
                            className="px-10 py-5 bg-primary text-black font-black rounded-2xl hover:shadow-amber-xl transition-all hover:-translate-y-1"
                        >
                            Hire Me Now
                        </a>
                    </div>
                </div>

                <footer className="mt-24 pt-12 border-t border-white/5 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} Kartik Shete. Built with React & Tailwind CSS.</p>
                </footer>
            </div>
        </section>
    );
};

export default Contact;
