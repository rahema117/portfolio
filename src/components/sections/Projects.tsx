import React from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink } from 'react-icons/fi';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../locales/translations';

const baseProjects = [
  {
    image: '/public/images/project3.png',
    demo: 'https://lumiere-1dlw.vercel.app/'
  },
  {
    image: '/public/images/project5.png',
    demo: 'https://rahema117.github.io/to-do-app/'
  },
  {
    image: '/public/images/project4.png',
    demo: 'https://lumiere-orpin-three.vercel.app/'
  }
];

const Projects = () => {
  const { language } = useLanguage();
  const rawProjects = translations[language].projects.items;
  
  const projects = rawProjects.map((item: any, i: number) => ({
    ...item,
    ...baseProjects[i]
  }));

  return (
    <section id="projects" className="py-24 bg-card-light dark:bg-card-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Custom Header matching the reference image */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-text-light dark:text-white mb-4 tracking-tight"
          >
            {language === 'ar' ? 'مشاريعي' : 'My Projects'}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 dark:text-gray-400 text-lg"
          >
            {language === 'ar' ? 'بعض المشاريع التي قمت بتطويرها' : 'Some of the projects I have developed'}
          </motion.p>
        </div>
        
        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-background-light dark:bg-[#0B1121] rounded-[20px] overflow-hidden shadow-sm border border-gray-200 dark:border-gray-800/60 group hover:-translate-y-2 hover:shadow-xl dark:hover:shadow-primary-dark/10 transition-all duration-300 flex flex-col"
            >
              {/* Project Image */}
              <div className="relative h-56 w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              {/* Project Content */}
              <div className="p-6 sm:p-8 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-text-light dark:text-white mb-3 group-hover:text-primary-dark dark:group-hover:text-primary-light transition-colors">
                  {project.title}
                </h3>
                
                {/* Short Description */}
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 flex-grow leading-relaxed">
                  {project.challenge}
                </p>

                {/* Technologies Used */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag: string, i: number) => (
                    <span 
                      key={i} 
                      className="px-3 py-1.5 bg-primary-light/10 dark:bg-primary-dark/20 text-primary-dark dark:text-primary-light text-xs font-semibold rounded-full border border-primary-light/20 dark:border-primary-dark/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Button */}
                <div className="mt-auto">
                  <a 
                    href={project.demo} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gray-300 dark:border-gray-700 text-text-light dark:text-gray-300 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800/80 hover:text-primary-dark dark:hover:text-white transition-all active:scale-95"
                  >
                    <FiExternalLink className="w-4 h-4" /> 
                    {language === 'ar' ? 'عرض حي' : 'Live Demo'}
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
