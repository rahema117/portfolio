import React from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../locales/translations';

const Testimonials = () => {
  const { language, t } = useLanguage();
  const rawTestimonials = translations[language].testimonials.items;
  
  // Use the first testimonial for the featured card layout
  const item = rawTestimonials[0];

  return (
    <section id="testimonials" className="py-24 bg-background-light dark:bg-background-dark overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Custom Section Header matching the design */}
        <div className="flex flex-col items-center justify-center text-center mb-16 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary-dark/5 dark:bg-primary-light/10 text-primary-dark dark:text-primary-light border border-primary-dark/20 dark:border-primary-light/20 mb-6 text-sm font-semibold shadow-sm"
          >
            <FaStar className="w-4 h-4" />
            <span>{t('testimonials.title')}</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-text-light dark:text-text-dark mb-4"
          >
            {language === 'ar' ? (
              <>ماذا يقول <span className="text-primary-dark dark:text-primary-light">الناس</span></>
            ) : (
              <>What People <span className="text-primary-dark dark:text-primary-light">Say</span></>
            )}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 dark:text-gray-400 max-w-lg mx-auto"
          >
            {language === 'ar' ? 'الثقة والتوصيات من عملائي السابقين' : 'Trust and recommendations from my previous clients'}
          </motion.p>
        </div>
        
        <div className="space-y-8 mt-12 relative z-10">
          {/* Main Testimonial Card */}
          {item && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-card-light dark:bg-card-dark rounded-[2rem] p-8 md:p-14 border border-gray-200 dark:border-gray-800 shadow-md relative flex flex-col items-center text-center"
            >
              {/* Big Quote Icon */}
              <div className="text-primary-dark dark:text-primary-light opacity-40 dark:opacity-20 mb-6">
                <FaQuoteLeft className="w-12 h-12" />
              </div>
              
              {/* Stars & Rating */}
              <div className="flex items-center gap-1 text-yellow-500 mb-8">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="w-5 h-5" />
                ))}
                <span className="text-orange-400 font-bold ml-2 rtl:mr-2 rtl:ml-0">5.0</span>
              </div>
              
              {/* Quote Text */}
              <p className="text-gray-700 dark:text-gray-300 italic mb-10 leading-relaxed text-lg md:text-xl max-w-2xl font-medium">
                "{item.text}"
              </p>
              
              {/* Author Info */}
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-primary-dark dark:bg-primary-light text-white dark:text-gray-900 flex items-center justify-center font-bold text-xl mb-4 shadow-sm">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-text-light dark:text-text-dark text-lg">{item.name}</h4>
                  <a href="https://www.linkedin.com/in/mennaomar/" className="text-primary-dark dark:text-primary-light text-sm hover:underline mt-1 block">
                    {language === 'ar' ? 'الملف الشخصي على لينكد إن' : 'LinkedIn Profile'}
                  </a>
                </div>
                
                {/* Small Pill Button */}
                <button className="mt-5 px-4 py-2 rounded-full bg-background-light dark:bg-background-dark border border-gray-200 dark:border-gray-700 flex items-center gap-2 text-xs font-semibold text-text-light dark:text-text-dark hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors shadow-sm">
                  <svg className="w-4 h-4 text-[#0A66C2]" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                  LinkedIn
                </button>
              </div>
            </motion.div>
          )}

          {/* Bottom Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-card-light dark:bg-card-dark rounded-3xl p-6 md:p-8 border border-gray-200 dark:border-gray-800 shadow-sm text-center max-w-2xl mx-auto"
          >
            <div className="flex items-center justify-center gap-1 text-yellow-500 mb-3">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className="w-5 h-5" />
              ))}
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-text-light dark:text-text-dark mb-2">
              {language === 'ar' ? 'رضا العملاء بنسبة 100٪' : '100% Client Satisfaction'}
            </h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              {language === 'ar' ? 'بناءً على تقييمات وتوصيات العملاء' : 'Based on client reviews and recommendations'}
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;
