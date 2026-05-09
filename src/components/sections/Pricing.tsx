import React, { useState } from 'react';
import SectionTitle from '../ui/SectionTitle';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../locales/translations';

const Pricing = () => {
  const [showPlans, setShowPlans] = useState(false);
  const { language, t } = useLanguage();
  const pricingPlans = translations[language].pricing.items;

  return (
    <section id="pricing" className="py-24 bg-card-light dark:bg-card-dark flex flex-col">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle={t('pricing.subtitle')} title={t('pricing.title')} />
        
        <div className="flex justify-center mt-8 mb-4 relative z-10">
          <button 
            onClick={() => setShowPlans(!showPlans)}
            className="cursor-pointer px-8 py-3 rounded-full bg-gradient-primary text-[#2F4F4F] font-bold hover:-translate-y-1 hover:shadow-lg transition-all duration-300 ease-in-out"
          >
            {showPlans ? 'Hide Pricing Plans' : 'View Pricing Plans'}
          </button>
        </div>

        <AnimatePresence>
          {showPlans && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div id="pricing-plans" className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 scroll-mt-24 pb-8">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`bg-background-light dark:bg-background-dark rounded-2xl p-8 relative shadow-sm hover:-translate-y-2 transition-transform duration-300 border-2 flex flex-col ${plan.popular ? 'border-primary-light' : 'border-gray-200 dark:border-gray-800 hover:border-primary-light/50'}`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-8 rtl:left-8 rtl:right-auto transform -translate-y-1/2">
                  <span className="bg-primary-dark dark:bg-primary-light text-white dark:text-gray-900 text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-full shadow-lg">
                    {t('pricing.mostPopular')}
                  </span>
                </div>
              )}
              
              <h3 className="text-2xl font-bold text-text-light dark:text-text-dark mb-2">{plan.name}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 h-10">{plan.description}</p>
              
              <div className="mb-8">
                <div className="flex items-center">
                  <span className="text-4xl font-extrabold text-primary-dark dark:text-primary-light tracking-tighter">{plan.price}</span>
                </div>
                <div className="mt-3">
                  <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800/80 py-1 px-3 rounded-full border border-gray-200 dark:border-gray-700">
                    {t('pricing.note')}
                  </span>
                </div>
              </div>
              
              <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <FiCheck className="w-5 h-5 text-green-500 mr-3 rtl:mr-0 rtl:ml-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600 dark:text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-3 rounded-full font-bold transition-all mt-auto ${plan.popular ? 'bg-primary-dark dark:bg-primary-light text-white dark:text-gray-900 hover:opacity-90 shadow-md' : 'bg-primary-light/10 text-primary-dark dark:text-primary-light hover:bg-primary-dark hover:text-white dark:hover:bg-primary-light dark:hover:text-gray-900'}`}>
                {t('pricing.choosePlan')}
              </button>
            </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Pricing;
