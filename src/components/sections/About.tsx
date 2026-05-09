import React from 'react';
import SectionTitle from '../ui/SectionTitle';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

const About = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-24 bg-card-light dark:bg-card-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle={t('about.subtitle')} title={t('about.title')} />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mt-12">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-background-light dark:bg-background-dark p-8 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800"
          >
            <h3 className="text-2xl font-bold mb-4 text-primary-dark dark:text-primary-light">{t('about.whoTitle')}</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
              {t('about.whoDesc1')}
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              {t('about.whoDesc2')}
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-6"
          >
            <div className="bg-background-light dark:bg-background-dark p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 text-center hover:-translate-y-2 transition-transform duration-300">
              <h4 className="text-4xl font-bold text-primary-dark dark:text-primary-light mb-2">1+</h4>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">{t('about.stats.experience')}</p>
            </div>
            <div className="bg-background-light dark:bg-background-dark p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 text-center hover:-translate-y-2 transition-transform duration-300">
              <h4 className="text-4xl font-bold text-primary-dark dark:text-primary-light mb-2">10+</h4>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">{t('about.stats.projects')}</p>
            </div>
            <div className="bg-background-light dark:bg-background-dark p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 text-center hover:-translate-y-2 transition-transform duration-300">
              <h4 className="text-4xl font-bold text-primary-dark dark:text-primary-light mb-2">100%</h4>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">{t('about.stats.dedication')}</p>
            </div>
            <div className="bg-background-light dark:bg-background-dark p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 text-center hover:-translate-y-2 transition-transform duration-300">
              <h4 className="text-4xl font-bold text-primary-dark dark:text-primary-light mb-2">24/7</h4>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">{t('about.stats.support')}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
