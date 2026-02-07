import React from 'react';
import { SKILL_CATEGORIES } from '../constants';
import { motion } from 'framer-motion';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 bg-slate-50 dark:bg-slate-900/50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Technical Skills</h2>
          <div className="w-16 h-1 bg-primary-600 mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            A comprehensive toolkit enabling me to tackle complex problems across the full stack and security landscape.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white dark:bg-dark-card rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all border-t-4 border-primary-500 flex flex-col h-full"
            >
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-8 text-center border-b border-slate-100 dark:border-slate-800 pb-4">
                {category.name}
              </h3>
              
              <div className="grid grid-cols-3 gap-y-8 gap-x-4">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="flex flex-col items-center group">
                    <div className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center p-2 rounded-xl bg-slate-50 dark:bg-slate-800 group-hover:bg-white dark:group-hover:bg-slate-700 shadow-sm group-hover:shadow-md transition-all duration-300 transform group-hover:-translate-y-1 border border-transparent group-hover:border-slate-200 dark:group-hover:border-slate-600">
                      <img 
                        src={skill.icon} 
                        alt={skill.name}
                        className={`w-full h-full object-contain ${skill.name === 'GitHub' ? 'dark:invert' : ''}`}
                      />
                    </div>
                    <span className="mt-3 text-xs md:text-sm font-medium text-slate-600 dark:text-slate-400 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors text-center">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;