import React from 'react';
import SectionTitle from '../ui/SectionTitle';
import { motion } from 'framer-motion';
import { FiLayout, FiSmartphone, FiMonitor, FiCode } from 'react-icons/fi';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../locales/translations';

const baseServices = [
  { icon: <FiCode className="w-8 h-8" /> },
  { icon: <FiSmartphone className="w-8 h-8" /> },
  { icon: <FiMonitor className="w-8 h-8" /> },
  { icon: <FiLayout className="w-8 h-8" /> }
];

const Services = () => {
  const { language, t } = useLanguage();
  const rawServices = translations[language].services.items;
  
  const services = rawServices.map((item, i) => ({
    ...item,
    ...baseServices[i]
  }));

  return (
    <section id="services" className="py-24 bg-background-light dark:bg-background-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle={t('services.subtitle')} title={t('services.title')} />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-card-light dark:bg-card-dark p-8 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-primary-light transition-colors group shadow-sm"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary-light/10 flex items-center justify-center text-primary-dark dark:text-primary-light mb-6 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-text-light dark:text-text-dark mb-4">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <ul className="space-y-3 mt-auto">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-gray-500 dark:text-gray-400 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-light mr-3 rtl:mr-0 rtl:ml-3"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
