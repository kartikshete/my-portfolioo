import {
    SiC,
    SiCplusplus,
    SiJavascript,
    SiPython,
    SiHtml5,
    SiCss3,
    SiBootstrap,
    SiTailwindcss,
    SiMongodb,
    SiMysql,
    SiNodedotjs,
    SiExpress,
    SiGit,
    SiGithub,
    SiCanva,
    SiFigma
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { FiCode } from 'react-icons/fi';

export const skillCategories = [
    {
        title: 'Foundational Specs',
        skills: [
            { name: 'C', icon: SiC, color: 'text-blue-500' },
            { name: 'C++', icon: SiCplusplus, color: 'text-blue-600' },
            { name: 'Java', icon: FaJava, color: 'text-red-500' },
            { name: 'Python', icon: SiPython, color: 'text-yellow-400' },
        ],
    },
    {
        title: 'Design & Visuals',
        skills: [
            { name: 'HTML5', icon: SiHtml5, color: 'text-orange-500' },
            { name: 'CSS3', icon: SiCss3, color: 'text-blue-400' },
            { name: 'JavaScript', icon: SiJavascript, color: 'text-yellow-300' },
            { name: 'Tailwind', icon: SiTailwindcss, color: 'text-cyan-400' },
        ],
    },
    {
        title: 'Architectural Data',
        skills: [
            { name: 'MongoDB', icon: SiMongodb, color: 'text-green-500' },
            { name: 'MySQL', icon: SiMysql, color: 'text-blue-500' },
        ],
    },
    {
        title: 'Modern Ecosystem',
        skills: [
            { name: 'Node.js', icon: SiNodedotjs, color: 'text-green-600' },
            { name: 'Express', icon: SiExpress, color: 'text-stone-400' },
        ],
    },
    {
        title: 'Tools & Design',
        skills: [
            { name: 'Git', icon: SiGit, color: 'text-orange-600' },
            { name: 'GitHub', icon: SiGithub, color: 'text-white' },
            { name: 'Figma', icon: SiFigma, color: 'text-purple-500' },
            { name: 'Canva', icon: SiCanva, color: 'text-cyan-500' },
            { name: 'VS Code', icon: FiCode, color: 'text-blue-500' },
        ],
    },
];
