import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-dark-card border-t border-slate-200 dark:border-slate-800 py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <div className="flex gap-6 mb-8">
            <a href={SOCIAL_LINKS.github} className="text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                <Github size={24} />
            </a>
            <a href={SOCIAL_LINKS.linkedin} className="text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                <Linkedin size={24} />
            </a>
            <a href={SOCIAL_LINKS.email} className="text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                <Mail size={24} />
            </a>
        </div>
        <p className="text-slate-500 dark:text-slate-400 text-sm text-center">
          &copy; {new Date().getFullYear()} Mayank Ameti. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
