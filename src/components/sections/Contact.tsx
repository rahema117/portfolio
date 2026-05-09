import React from 'react';
import SectionTitle from '../ui/SectionTitle';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { useLanguage } from '../../context/LanguageContext';

const Contact = () => {
  const { t } = useLanguage();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem('name') as HTMLInputElement).value;
    const email = (form.elements.namedItem('email') as HTMLInputElement).value;
    const subject = (form.elements.namedItem('subject') as HTMLInputElement).value;
    const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value;
    
    const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0AMessage:%0D%0A${message}`;
    const mailtoUrl = `mailto:rahmaanwar1012@gmail.com?subject=${encodeURIComponent(subject || 'New Contact Request')}&body=${body}`;
    
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="py-24 bg-card-light dark:bg-card-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle={t('contact.subtitle')} title={t('contact.title')} />
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mt-12">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
              {t('contact.intro')}
            </p>
            
            <div className="bg-background-light dark:bg-background-dark p-6 rounded-2xl flex items-center gap-6 border border-gray-200 dark:border-gray-800 shadow-sm hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-full bg-primary-light/10 flex items-center justify-center text-primary-dark dark:text-primary-light flex-shrink-0">
                <FiMail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-text-light dark:text-text-dark mb-1">{t('contact.email')}</h4>
                <a href="mailto:rahmaanwar1012@gmail.com" className="text-gray-500 dark:text-gray-400 text-sm hover:text-primary-dark dark:hover:text-primary-light transition-colors break-all">rahmaanwar1012@gmail.com</a>
              </div>
            </div>
            
            <div className="bg-background-light dark:bg-background-dark p-6 rounded-2xl flex items-center gap-6 border border-gray-200 dark:border-gray-800 shadow-sm hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-full bg-primary-light/10 flex items-center justify-center text-primary-dark dark:text-primary-light flex-shrink-0">
                <FiPhone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-text-light dark:text-text-dark mb-1">{t('contact.phone')}</h4>
                <a href="tel:+201021433048" className="text-gray-500 dark:text-gray-400 text-sm hover:text-primary-dark dark:hover:text-primary-light transition-colors">+201021433048</a>
              </div>
            </div>
            
            <div className="bg-background-light dark:bg-background-dark p-6 rounded-2xl flex items-center gap-6 border border-gray-200 dark:border-gray-800 shadow-sm hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-full bg-primary-light/10 flex items-center justify-center text-primary-dark dark:text-primary-light flex-shrink-0">
                <FiMapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-text-light dark:text-text-dark mb-1">{t('contact.location')}</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{t('contact.locationValue')}</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3 bg-background-light dark:bg-background-dark p-8 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm flex flex-col justify-between"
          >
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('contact.formName')}</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name"
                    required
                    className="w-full px-4 py-3 bg-card-light dark:bg-card-dark border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-transparent text-text-light dark:text-text-dark transition-colors"
                    placeholder={t('contact.formNamePlace')}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('contact.formEmail')}</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email"
                    required
                    className="w-full px-4 py-3 bg-card-light dark:bg-card-dark border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-transparent text-text-light dark:text-text-dark transition-colors"
                    placeholder={t('contact.formEmailPlace')}
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('contact.formSubject')}</label>
                <input 
                  type="text" 
                  id="subject" 
                  name="subject"
                  required
                  className="w-full px-4 py-3 bg-card-light dark:bg-card-dark border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-transparent text-text-light dark:text-text-dark transition-colors"
                  placeholder={t('contact.formSubjectPlace')}
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('contact.formMessage')}</label>
                <textarea 
                  id="message" 
                  name="message"
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-card-light dark:bg-card-dark border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-transparent text-text-light dark:text-text-dark transition-colors resize-none"
                  placeholder={t('contact.formMessagePlace')}
                ></textarea>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <button 
                  type="submit"
                  className="w-full sm:w-1/2 py-4 bg-primary-dark dark:bg-primary-light text-white dark:text-gray-900 font-bold rounded-xl hover:opacity-90 active:scale-[0.98] transition-all shadow-md flex justify-center items-center gap-2 group"
                >
                  <span>{t('contact.sendBtn')}</span> <FiMail className="group-hover:translate-x-1 transition-transform rtl:group-hover:-translate-x-1" />
                </button>
                <a 
                  href="https://wa.me/01021433048" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full sm:w-1/2 py-4 bg-[#25D366] text-white font-bold rounded-xl hover:bg-[#128C7E] transition-colors shadow-md flex justify-center items-center gap-2"
                >
                  WhatsApp <FaWhatsapp className="w-5 h-5" />
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
