import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiHome, FiUser, FiBriefcase, FiCpu, FiMail, FiGithub, FiLinkedin, FiInstagram, FiMenu, FiX } from 'react-icons/fi';
import profileImg from '../assets/profile.png';

const Navbar = () => {
    const [activeSection, setActiveSection] = useState('home');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const links = [
        { name: 'Home', href: '#home', icon: FiHome },
        { name: 'About', href: '#about', icon: FiUser },
        { name: 'Skills', href: '#skills', icon: FiCpu },
        { name: 'Projects', href: '#projects', icon: FiBriefcase },
        { name: 'Contact', href: '#contact', icon: FiMail },
    ];

    const socialLinks = [
        { icon: FiGithub, href: 'https://github.com/kartik-shete' },
        { icon: FiLinkedin, href: 'https://www.linkedin.com/in/kartik-shete-a61831321' },
        { icon: FiInstagram, href: 'https://www.instagram.com/its_.kartik_s__88/' },
    ];

    useEffect(() => {
        const handleScroll = () => {
            const sections = ['home', 'about', 'skills', 'projects', 'contact'];
            const scrollPosition = window.scrollY + 200;

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element && scrollPosition >= element.offsetTop && scrollPosition < element.offsetTop + element.offsetHeight) {
                    setActiveSection(section);
                    break;
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            {/* Desktop Sidebar */}
            <nav className="fixed left-0 top-0 bottom-0 w-24 lg:w-64 bg-dark-lighter border-r border-white/5 hidden md:flex flex-col items-center lg:items-stretch py-8 z-50">
                {/* Profile Photo Area */}
                <div className="px-8 mb-10 flex flex-col items-center lg:items-start group">
                    <div className="relative mb-6">
                        <div className="w-16 h-16 lg:w-24 lg:h-24 rounded-2xl overflow-hidden border-2 border-primary/20 group-hover:border-primary transition-all duration-500 shadow-2xl">
                            <img 
                                src={profileImg} 
                                alt="Kartik Shete" 
                                className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-500"
                            />
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-dark animate-pulse" />
                    </div>
                    <a href="#" className="font-heading font-black text-2xl tracking-tighter">
                        K<span className="text-primary lg:inline hidden">artik</span><span className="text-primary lg:hidden">.</span>
                    </a>
                    <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em] mt-1 lg:block hidden">Full Stack Developer</p>
                </div>

                {/* Links */}
                <div className="flex-1 px-4 space-y-2">
                    {links.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className={`sidebar-link ${activeSection === link.href.slice(1) ? 'active' : ''}`}
                        >
                            <link.icon size={20} className="shrink-0" />
                            <span className="font-medium lg:block hidden">{link.name}</span>
                        </a>
                    ))}
                </div>

                {/* Socials */}
                <div className="px-8 mt-auto flex lg:flex-row flex-col items-center gap-4 py-6 border-t border-white/5">
                    {socialLinks.map((social, idx) => (
                        <a
                            key={idx}
                            href={social.href}
                            target="_blank"
                            rel="noreferrer"
                            className="text-gray-400 hover:text-primary transition-colors"
                        >
                            <social.icon size={18} />
                        </a>
                    ))}
                </div>
            </nav>

            {/* Mobile Header */}
            <div className="md:hidden fixed top-0 left-0 right-0 bg-dark-lighter/80 backdrop-blur-lg border-bottom border-white/5 h-16 flex items-center justify-between px-6 z-[60]">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-primary/20">
                        <img src={profileImg} alt="K" className="w-full h-full object-cover object-top" />
                    </div>
                    <a href="#" className="font-heading font-black text-xl tracking-tighter">
                        Kartik<span className="text-primary">.</span>
                    </a>
                </div>
                <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white">
                    {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        className="fixed inset-0 bg-dark z-50 md:hidden flex flex-col items-center justify-center space-y-8"
                    >
                        <div className="w-32 h-32 rounded-3xl overflow-hidden border-2 border-primary/20 mb-4">
                            <img src={profileImg} alt="Kartik Shete" className="w-full h-full object-cover object-top" />
                        </div>
                        {links.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-3xl font-heading font-bold hover:text-primary transition-colors"
                            >
                                {link.name}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
