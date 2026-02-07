import React from 'react';
import { Download, FileText } from 'lucide-react';

const ResumeCTA: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
            <FileText className="text-primary-200" size={28} />
            <h2 className="text-2xl font-bold">Interested in my full profile?</h2>
          </div>
          <p className="text-primary-100 max-w-lg">
            Download my resume to view detailed qualifications, academic history, and complete project portfolio.
          </p>
        </div>
        <button
          onClick={() => alert("Resume download started (Demo Only)")}
          className="px-8 py-3 bg-white text-primary-700 hover:bg-primary-50 rounded-full font-bold shadow-lg transition-all transform hover:scale-105 flex items-center gap-2 whitespace-nowrap"
        >
          Download Resume <Download size={20} />
        </button>
      </div>
    </section>
  );
};

export default ResumeCTA;
