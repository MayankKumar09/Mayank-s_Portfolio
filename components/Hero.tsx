import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-primary-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-72 h-72 bg-blue-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <h2 className="text-primary-600 dark:text-primary-400 font-semibold tracking-wide uppercase text-sm mb-4">
            Portfolio
            </h2>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold text-slate-900 dark:text-white mb-6">
            Mayank Ameti
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl text-slate-600 dark:text-slate-300 mb-6 font-light">
            Computer Science Honours Student <br className="hidden sm:block" />
            <span className="text-primary-600 dark:text-primary-400 font-medium">Cybersecurity & Full Stack Developer</span>
            </p>
            <p className="max-w-2xl mx-auto text-slate-500 dark:text-slate-400 text-lg mb-10 leading-relaxed">
            Building secure, scalable digital experiences. I merge robust backend logic with clean frontend design, ensuring every line of code adds value and security.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
                onClick={scrollToProjects}
                className="px-8 py-3.5 rounded-full bg-primary-600 hover:bg-primary-700 text-white font-medium text-lg transition-all shadow-lg shadow-primary-600/30 flex items-center gap-2"
            >
                View Projects <ArrowRight size={20} />
            </button>
            <button
                onClick={() => {
                   // Simulate download
                   alert("Resume download started (Demo Only)");
                }}
                className="px-8 py-3.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-white font-medium text-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center gap-2"
            >
                Download Resume <Download size={20} />
            </button>
            </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
