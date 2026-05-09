import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FaReact, FaHtml5, FaCss3Alt, FaJs, FaDownload } from 'react-icons/fa';
import { useLanguage } from '../../context/LanguageContext';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section id="hero" className="min-h-screen flex items-center pt-20 overflow-hidden relative bg-background-light dark:bg-background-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-start z-10"
          >
            <p className="text-xl font-medium text-primary-dark dark:text-primary-light mb-4">
              {t('hero.hi')}
            </p>
            <h1 className="text-5xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight text-text-light dark:text-text-dark">
              {t('hero.name')} <br />
              <span className="text-gray-500 dark:text-gray-400 text-4xl">{t('hero.role')}</span>
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-xl mx-auto lg:mx-0">
              {t('hero.description')}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4 rtl:space-x-reverse">
              <Link
                to="projects"
                spy={true}
                smooth={true}
                offset={-80}
                duration={500}
                className="cursor-pointer w-full sm:w-auto px-8 py-3 rounded-full bg-primary-dark dark:bg-primary-light text-white dark:text-gray-900 font-bold hover:opacity-90 hover:-translate-y-1 transition-all shadow-lg text-center"
              >
                {t('hero.viewProjects')}
              </Link>
              <a
                href="/public/MY CV.pdf"
                download
                className="cursor-pointer w-full sm:w-auto px-8 py-3 rounded-full border-2 border-primary-dark dark:border-primary-light text-primary-dark dark:text-primary-light font-bold hover:bg-primary-dark hover:text-white dark:hover:bg-primary-light dark:hover:text-gray-900 hover:-translate-y-1 transition-all duration-300 ease-in-out text-center flex justify-center items-center gap-2 shadow-lg hover:shadow-primary-dark/20"
              >
                <FaDownload className="text-lg" /> Download CV
              </a>
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-96 h-96 mx-auto">
              {/* Decorative Circle Background */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-dark to-primary-light rounded-full opacity-20 animate-pulse"></div>
              
              {/* Profile Image Container - Using a placeholder for now */}
              <div className="absolute inset-4 rounded-full bg-card-light dark:bg-card-dark border-4 border-background-light dark:border-background-dark shadow-2xl overflow-hidden flex items-center justify-center">
                <div className="text-center">
                  <span className="text-6xl text-primary-dark dark:text-primary-light font-bold pb-2">&lt;/&gt;</span>
                  <p className="font-bold tracking-widest text-text-light dark:text-text-dark mt-2">{t('hero.logoName')}</p>
                </div>
              </div>

              {/* Floating Icons */}
              <motion.div 
                animate={{ y: [-10, 10, -10] }} 
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 flex -left-4 rtl:-right-4 rtl:left-auto bg-white dark:bg-gray-800 p-3 rounded-full shadow-lg text-[#61DAFB] text-3xl"
              >
                <FaReact />
              </motion.div>
              
              <motion.div 
                animate={{ y: [10, -10, 10] }} 
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-20 -right-8 rtl:-left-8 rtl:right-auto bg-white dark:bg-gray-800 p-3 rounded-full shadow-lg text-[#E34F26] text-3xl"
              >
                <FaHtml5 />
              </motion.div>
              
              <motion.div 
                animate={{ y: [-15, 15, -15] }} 
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute bottom-20 -left-6 rtl:-right-6 rtl:left-auto bg-white dark:bg-gray-800 p-3 rounded-full shadow-lg text-[#F7DF1E] text-3xl flex items-center justify-center"
              >
                <span className="w-8 h-8 bg-black flex items-center justify-center rounded"><FaJs className="text-[#F7DF1E]" /></span>
              </motion.div>
              
              <motion.div 
                animate={{ y: [15, -15, 15] }} 
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className="absolute bottom-10 -right-2 rtl:-left-2 rtl:right-auto bg-white dark:bg-gray-800 p-3 rounded-full shadow-lg text-[#1572B6] text-3xl"
              >
                <FaCss3Alt />
              </motion.div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;
