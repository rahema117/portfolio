import React from 'react';
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from 'react-icons/fi';
import { animateScroll as scroll } from 'react-scroll';
import { useLanguage } from '../../context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();
  
  const scrollToTop = () => {
    scroll.scrollToTop();
  };

  return (
    <footer className="bg-card-light dark:bg-card-dark py-12 border-t border-gray-200 dark:border-gray-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          
          <div className="text-center md:text-start">
            <h3 className="text-2xl font-bold text-primary-dark dark:text-primary-light mb-2">{t('footer.dontBeShy')}</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm max-w-sm mx-auto md:mx-0">
              {t('footer.dontBeShyDesc')}
            </p>
          </div>

          <div className="text-center flex flex-col items-center">
            <span className="text-4xl font-bold mb-6 text-text-light dark:text-text-dark tracking-wider">R.A</span>
            <div className="flex space-x-4 rtl:space-x-reverse">
              <a href="https://github.com/rahema117" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-background-light dark:bg-background-dark border border-gray-200 dark:border-gray-700 hover:bg-primary-light hover:text-white dark:hover:bg-primary-dark transition-all">
                <FiGithub className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/rahmadev1012/" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-background-light dark:bg-background-dark border border-gray-200 dark:border-gray-700 hover:bg-primary-light hover:text-white dark:hover:bg-primary-dark transition-all">
                <FiLinkedin className="w-5 h-5" />
              </a>
              <a href="mailto:rahmaanwar1012@gmail.com" className="p-3 rounded-full bg-background-light dark:bg-background-dark border border-gray-200 dark:border-gray-700 hover:bg-primary-light hover:text-white dark:hover:bg-primary-dark transition-all">
                <FiMail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="text-center md:text-end">
            <h3 className="text-2xl font-bold text-primary-dark dark:text-primary-light mb-2">{t('footer.whoAmI')}</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm max-w-sm mx-auto md:ms-auto md:me-0">
              {t('footer.whoAmIDesc')}
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-center text-sm text-gray-500 dark:text-gray-400 flex justify-center">
          <p>{t('footer.copyright').replace('{year}', new Date().getFullYear().toString())}</p>
        </div>
      </div>

      <button
        onClick={scrollToTop}
        className="absolute bottom-8 right-8 rtl:left-8 rtl:right-auto p-3 rounded-full bg-primary-dark dark:bg-primary-light text-white dark:text-gray-900 hover:scale-110 transition-transform shadow-lg z-10"
        aria-label="Scroll to top"
      >
        <FiArrowUp className="w-5 h-5" />
      </button>
    </footer>
  );
};

export default Footer;
