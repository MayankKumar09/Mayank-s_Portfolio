import portfolioImg from './images/portfolio.png';
import React from 'react';
import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../constants';
import { motion } from 'framer-motion';


const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-slate-50 dark:bg-slate-900/50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">About Me</h2>
          <div className="w-16 h-1 bg-primary-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-primary-600 rounded-2xl rotate-6 opacity-20"></div>
              {/* 
                  NOTE: To use your own image:
                  1. Rename your photo to 'profile.jpg'
                  2. Place it in the root directory
                  3. Change src below to: "./profile.jpg"
              */}
              <img
                src={portfolioImg}
                alt="Mayank Ameti"
                className="relative z-10 rounded-2xl shadow-xl w-72 h-72 md:w-96 md:h-96 object-cover border-4 border-white dark:border-slate-800"
              />
            </div>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Passionate about Security & Code
            </h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              I am a final-year Computer Science Honours Student with a strong focus on Cybersecurity and Full Stack Development. My journey involves not just building applications, but understanding how to secure them from the ground up. I thrive in dynamic environments where I can apply my knowledge of Java, SQL, and modern web frameworks to solve real-world problems.
            </p>

            <div className="bg-white dark:bg-dark-card p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-lg text-primary-600 dark:text-primary-400">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-slate-900 dark:text-white">Education</h4>
                  <p className="text-primary-600 dark:text-primary-400 font-medium">{EDUCATION.degree}</p>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">{EDUCATION.institution}</p>
                  <p className="text-slate-400 dark:text-slate-500 text-sm mt-1">{EDUCATION.period}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;