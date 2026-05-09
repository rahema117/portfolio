import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import { FaGraduationCap, FaUniversity, FaCertificate, FaBookmark } from 'react-icons/fa';
import { FiExternalLink } from 'react-icons/fi';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../locales/translations';

const Education = () => {
  const { language, t } = useLanguage();
  const certPoints = translations[language].education.certPoints;

  return (
    <section id="education" className="py-24 bg-background-light dark:bg-background-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle={t('education.subtitle')} title={t('education.title')} />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col bg-card-light dark:bg-[#1C1C36] rounded-2xl border border-gray-200 dark:border-primary-light/20 shadow-lg overflow-hidden"
          >
            {/* Card Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200 dark:border-primary-light/20">
              <div className="flex items-center gap-3">
                <FaGraduationCap className="text-primary-light text-2xl" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{t('education.eduTitle')}</h3>
              </div>
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{t('education.eduDate')}</span>
            </div>

            {/* Card Body */}
            <div className="p-6 flex-1 text-gray-700 dark:text-gray-300">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{t('education.degree')}</h4>
                  <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <FaUniversity className="text-primary-light/70" />
                    <span>{t('education.university')}</span>
                  </div>
                </div>
                <img src="/public/images/azhar.jpg" alt="University Logo" className="w-16 h-16 object-contain hidden sm:block bg-white rounded-md p-1 border border-gray-200 dark:border-gray-700 shadow-sm" title="Add azhar.png to public directory" />
              </div>

              <div className="space-y-4 text-sm md:text-base leading-relaxed">
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">{t('education.specializationLabel')}</strong> {t('education.specialization')}
                </p>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">{t('education.gradProjectLabel')}</strong> {t('education.gradProject')}
                </p>
                <p>
                  <strong className="text-gray-900 dark:text-gray-100">{t('education.courseworkLabel')}</strong> {t('education.coursework')}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Certificates Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col bg-card-light dark:bg-[#1C1C36] rounded-2xl border border-gray-200 dark:border-primary-light/20 shadow-lg overflow-hidden"
          >
            {/* Card Header */}
            <div className="px-6 py-5 border-b border-gray-200 dark:border-primary-light/20">
              <div className="flex items-center gap-3">
                <FaCertificate className="text-primary-light text-2xl" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{t('education.certTitle')}</h3>
              </div>
            </div>

            {/* Card Body */}
            <div className="p-6 flex-1 text-gray-700 dark:text-gray-300 relative">
              <div className="flex justify-between items-start mb-6 mt-1">
                <div className="pr-16 rtl:pr-0 rtl:pl-16">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white">{t('education.certName')}</h4>
                  <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mt-2">
                    <FaBookmark className="text-primary-light/70" />
                    <span>{t('education.certDate')}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-3 absolute right-6 rtl:right-auto rtl:left-6 -top-2">
                  <a
                    href="#"
                    aria-label="View Certificate"
                    className="flex-shrink-0 w-8 h-8 rounded-full border border-gray-300 dark:border-primary-light/30 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-primary-light dark:hover:text-primary-light hover:border-primary-light dark:hover:border-primary-light transition-colors relative z-10 bg-card-light dark:bg-[#1C1C36]"
                  >
                    <FiExternalLink className="text-sm transform rtl:-scale-x-100" />
                  </a>
                  <img src="/public/images/digilians.png" alt="Digilians Logo" className="w-16 h-16 object-contain hidden sm:block bg-white rounded-md p-1 border border-gray-200 dark:border-gray-700 shadow-sm relative z-10" title="Add digilians.png to public directory" />
                </div>
              </div>

              <div className="text-sm md:text-base">
                <p className="mb-3 font-medium text-gray-800 dark:text-gray-200">{t('education.certDescTitle')}</p>
                <ul className="list-inside space-y-2 text-gray-600 dark:text-gray-300">
                  {certPoints.map((point: string, i: number) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-primary-light mt-1 text-xs">•</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Education;
