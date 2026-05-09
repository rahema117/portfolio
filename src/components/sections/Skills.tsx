import React from 'react';
import SectionTitle from '../ui/SectionTitle';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaPaintBrush, FaServer, FaDatabase, FaMicrochip, FaTools, FaBrain,
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap,
  FaNodeJs, FaGitAlt, FaGithub, FaPython
} from 'react-icons/fa';
import {
  SiTailwindcss, SiExpress, SiMysql, SiFlask
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { BiGitBranch } from "react-icons/bi";
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../locales/translations';

const categoryIcons = [
  <FaPaintBrush className="w-8 h-8 text-primary-light" />,
  <FaServer className="w-8 h-8 text-primary-light" />,
  <FaDatabase className="w-8 h-8 text-primary-light" />,
  <FaMicrochip className="w-8 h-8 text-primary-light" />,
  <FaTools className="w-8 h-8 text-primary-light" />,
  <FaBrain className="w-8 h-8 text-primary-light" />
];

const getTagIcon = (tag: string) => {
  const t = tag.toLowerCase();
  if (t.includes('react')) return <FaReact className="text-[#61DAFB]" />;
  if (t.includes('html')) return <FaHtml5 className="text-[#E34F26]" />;
  if (t.includes('css')) return <FaCss3Alt className="text-[#1572B6]" />;
  if (t.includes('bootstrap')) return <FaBootstrap className="text-[#7952B3]" />;
  if (t.includes('tailwind')) return <SiTailwindcss className="text-[#06B6D4]" />;
  if (t.includes('javascript') || t === 'js') return <FaJs className="text-[#F7DF1E]" />;
  if (t.includes('node')) return <FaNodeJs className="text-[#339933]" />;
  if (t.includes('express')) return <SiExpress className="text-gray-800 dark:text-white" />;
  if (t.includes('python')) return <FaPython className="text-[#3776AB]" />;
  if (t.includes('flask')) return <SiFlask className="text-gray-800 dark:text-white" />;
  if (t.includes('sql server')) return <FaServer className="text-[#CC2927]" />;
  if (t.includes('mysql')) return <SiMysql className="text-[#4479A1]" />;
  if (t.includes('oracle')) return <FaDatabase className="text-[#F80000]" />;
  if (t === 'git') return <FaGitAlt className="text-[#F05032]" />;
  if (t.includes('github')) return <FaGithub className="text-gray-800 dark:text-white" />;
  if (t.includes('vs code')) return <VscVscode className="text-[#007ACC]" />;
  if (t.includes('problem')) return <FaBrain className="text-primary-light" />;
  if (t.includes('data')) return <FaDatabase className="text-primary-light" />;
  if (t.includes('algorithms')) return <FaMicrochip className="text-primary-light" />;
  if (t.includes('rest api')) return <FaServer className="text-primary-light" />;
  return <BiGitBranch className="text-gray-500" />;
};

const Skills = () => {
  const { language, t } = useLanguage();
  const skillsData = translations[language].skills.items;

  return (
    <section id="skills" className="py-24 bg-card-light dark:bg-card-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle={t('skills.subtitle')} title={t('skills.title')} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {skillsData.map((skill: any, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-background-light dark:bg-background-dark p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 hover:border-primary-light hover:shadow-md transition-all group flex flex-col"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-primary-light/10 p-3 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  {categoryIcons[index % categoryIcons.length]}
                </div>
                <h3 className="font-bold text-text-light dark:text-text-dark text-xl">{skill.title}</h3>
              </div>
              
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                {skill.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {skill.tags.map((tag: string, i: number) => (
                  <div 
                    key={i} 
                    className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700/50 rounded-full text-xs font-semibold text-gray-700 dark:text-gray-300 hover:border-primary-light/50 transition-colors"
                  >
                    {getTagIcon(tag)}
                    <span>{tag}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
