import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import type { TxKeyPath } from '../../context/LanguageContext';

const navLinks: { name: string; to: string; textKey: TxKeyPath }[] = [
  { name: 'Home', to: 'hero', textKey: 'navbar.home' },
  { name: 'About', to: 'about', textKey: 'navbar.about' },
  { name: 'Education', to: 'education', textKey: 'navbar.education' },
  { name: 'Skills', to: 'skills', textKey: 'navbar.skills' },
  { name: 'Experience', to: 'experience', textKey: 'navbar.experience' },
  { name: 'Services', to: 'services', textKey: 'navbar.services' },
  { name: 'Projects', to: 'projects', textKey: 'navbar.projects' },
  { name: 'Pricing', to: 'pricing', textKey: 'navbar.pricing' },
  { name: 'Testimonials', to: 'testimonials', textKey: 'navbar.testimonials' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-bold text-primary-dark dark:text-primary-light">R.A</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6 rtl:space-x-reverse">
            <div className="flex items-center space-x-4 rtl:space-x-reverse bg-card-light dark:bg-card-dark rounded-full px-6 py-2 shadow-sm border border-gray-200 dark:border-gray-800">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  spy={true}
                  smooth={true}
                  offset={-80}
                  duration={500}
                  className="cursor-pointer text-sm font-medium hover:text-primary-dark dark:hover:text-primary-light transition-colors"
                  activeClass="text-primary-dark dark:text-primary-light font-bold"
                >
                  {t(link.textKey)}
                </Link>
              ))}
            </div>
            
            <button
              onClick={toggleLanguage}
              className="px-3 py-1 rounded-full font-bold text-sm bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle Language"
            >
              {language === 'en' ? 'AR' : 'EN'}
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <FiSun className="w-5 h-5 text-yellow-400" /> : <FiMoon className="w-5 h-5 text-gray-600" />}
            </button>
            
            <Link
              to="contact"
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              className="cursor-pointer bg-primary-dark dark:bg-primary-light text-white dark:text-gray-900 px-6 py-2 rounded-full font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              {t('navbar.contact')} <span className="text-xl">↗</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4 rtl:space-x-reverse">
            <button
              onClick={toggleLanguage}
              className="px-3 py-1 rounded-full font-bold text-sm bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
            >
              {language === 'en' ? 'AR' : 'EN'}
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
            >
               {theme === 'dark' ? <FiSun className="w-5 h-5 text-yellow-400" /> : <FiMoon className="w-5 h-5 text-gray-600" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 dark:text-gray-300 hover:text-primary-dark dark:hover:text-primary-light"
            >
              {isOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-background-light dark:bg-background-dark shadow-lg absolute w-full left-0 top-20 border-t border-gray-200 dark:border-gray-800">
          <div className="px-4 py-4 justify-center items-center flex flex-col space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                spy={true}
                smooth={true}
                offset={-80}
                duration={500}
                onClick={() => setIsOpen(false)}
                className="cursor-pointer block text-base font-medium hover:text-primary-dark dark:hover:text-primary-light"
              >
                {t(link.textKey)}
              </Link>
            ))}
            <Link
              to="contact"
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              onClick={() => setIsOpen(false)}
              className="cursor-pointer inline-flex w-auto mt-2 bg-primary-dark dark:bg-primary-light text-white dark:text-gray-900 px-6 py-2 rounded-full font-medium hover:opacity-90"
            >
              {t('navbar.contact')}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
