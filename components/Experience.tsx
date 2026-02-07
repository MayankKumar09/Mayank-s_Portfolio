import React from 'react';
import { Briefcase } from 'lucide-react';
import { EXPERIENCE } from '../constants';
import { motion } from 'framer-motion';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-white dark:bg-dark-bg transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Professional Experience</h2>
          <div className="w-16 h-1 bg-primary-600 mx-auto rounded-full"></div>
        </div>

        <div className="relative border-l-2 border-slate-200 dark:border-slate-700 ml-3 md:ml-0 space-y-12">
          {EXPERIENCE.map((exp, index) => (
            <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-8 md:pl-0"
            >
                {/* Timeline Dot */}
                <div className="absolute -left-[9px] top-0 w-5 h-5 rounded-full bg-primary-600 border-4 border-white dark:border-dark-bg"></div>

                <div className="md:grid md:grid-cols-12 md:gap-8">
                    {/* Date - Left Side on Desktop */}
                    <div className="md:col-span-3 md:text-right mb-2 md:mb-0">
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300">
                            {exp.period}
                        </span>
                    </div>

                    {/* Card - Right Side on Desktop */}
                    <div className="md:col-span-9">
                        <div className="bg-white dark:bg-dark-card p-6 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-shadow duration-300">
                            <div className="flex items-center gap-3 mb-2">
                                <Briefcase className="text-primary-600 dark:text-primary-400" size={20} />
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{exp.role}</h3>
                            </div>
                            <h4 className="text-lg text-slate-600 dark:text-slate-300 mb-4 font-medium">{exp.company}</h4>
                            <ul className="space-y-2">
                                {exp.description.map((item, i) => (
                                    <li key={i} className="flex items-start gap-2 text-slate-600 dark:text-slate-400">
                                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary-500 flex-shrink-0"></span>
                                        <span className="leading-relaxed">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
