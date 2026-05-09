import React from 'react';
import SectionTitle from '../ui/SectionTitle';
import TimelineItem from '../ui/TimelineItem';
import { FiBriefcase } from 'react-icons/fi';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../locales/translations';

const baseExperienceData = [
  { icon: <FiBriefcase className="w-4 h-4" />, logo: '/public/images/digilians.png' },
  { icon: <FiBriefcase className="w-4 h-4" />, logo: '/public/images/route.png' },
  { icon: <FiBriefcase className="w-4 h-4" />, logo: '/public/images/iti.png' }
];

const Experience = () => {
  const { language, t } = useLanguage();
  const rawExperiences = translations[language].experience.items;

  const experienceData = rawExperiences.map((item, i) => ({
    ...item,
    id: i + 1,
    ...baseExperienceData[i]
  }));

  return (
    <section id="experience" className="py-24 bg-background-light dark:bg-background-dark">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle={t('experience.subtitle')} title={t('experience.title')} />
        
        <div className="mt-12">
          {experienceData.map((item) => (
            <TimelineItem 
              key={item.id}
              date={item.date}
              title={item.title}
              subtitle={item.subtitle}
              icon={item.icon}
              logo={item.logo}
            >
              <div className="space-y-4">
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm md:text-base">
                  {item.description}
                </p>
              </div>
            </TimelineItem>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
