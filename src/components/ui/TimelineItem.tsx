import React from 'react';
import { motion } from 'framer-motion';

interface TimelineItemProps {
  date: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  logo?: string;
  children: React.ReactNode;
}

const TimelineItem: React.FC<TimelineItemProps> = ({ date, title, subtitle, icon, logo, children }) => {
  return (
    <div className="relative pl-12 pb-12 last:pb-0">
      {/* Vertical Line */}
      <div className="absolute left-[15px] top-0 bottom-0 w-[2px] bg-gray-200 dark:bg-gray-800"></div>
      
      {/* Icon */}
      <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-background-light dark:bg-background-dark flex items-center justify-center border-2 border-primary-dark dark:border-primary-light text-primary-dark dark:text-primary-light z-10 mx-[-1px]">
        {icon}
      </div>
      
      {/* Content Card */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-card-light dark:bg-card-dark p-6 md:p-8 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm hover:border-primary-light/50 transition-colors relative"
      >
        <div className="flex justify-between items-start mb-4 gap-4">
          <span className="inline-block px-4 py-1.5 bg-background-light dark:bg-background-dark rounded-full text-xs font-bold text-primary-dark dark:text-primary-light">
            {date}
          </span>
          {logo && (
            <img 
              src={logo} 
              alt={`${title} Logo`} 
              className="w-12 h-12 object-contain bg-white rounded-md p-1 border border-gray-200 dark:border-gray-700 shadow-sm flex-shrink-0 hidden sm:block absolute right-6 top-6 rtl:right-auto rtl:left-6" 
              title="Add company logo to public/images directory"
            />
          )}
        </div>
        <h3 className="text-xl md:text-2xl font-bold text-text-light dark:text-text-dark mb-2 pr-0 sm:pr-14 rtl:sm:pr-0 rtl:sm:pl-14">{title}</h3>
        <p className="text-gray-500 dark:text-gray-400 font-medium mb-6 flex items-center gap-2 text-sm md:text-base">
          <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span> {subtitle}
        </p>
        
        <div className="space-y-4">
          {children}
        </div>
      </motion.div>
    </div>
  );
};

export default TimelineItem;
