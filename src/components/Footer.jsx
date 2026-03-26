import React from 'react';
import { Github, Linkedin, Mail, Code2 } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-12 text-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        
        <div className="flex items-center gap-2 mb-6">
          <span className="font-primary text-2xl font-bold tracking-tight text-white">
            <span className="text-gradient">Anish</span> Portfolio
          </span>
        </div>

        <div className="flex space-x-6 mb-8">
          <a href="https://github.com/Anishraj277" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-indigo-400 transition-colors bg-slate-900 p-3 rounded-full border border-slate-800">
            <Github className="w-5 h-5" />
            <span className="sr-only">GitHub</span>
          </a>
          <a href="https://linkedin.com/in/Anishkumar277" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-indigo-400 transition-colors bg-slate-900 p-3 rounded-full border border-slate-800">
            <Linkedin className="w-5 h-5" />
            <span className="sr-only">LinkedIn</span>
          </a>
          <a href="mailto:anishkumarraj277@gmail.com" className="text-slate-400 hover:text-indigo-400 transition-colors bg-slate-900 p-3 rounded-full border border-slate-800">
            <Mail className="w-5 h-5" />
            <span className="sr-only">Email</span>
          </a>
        </div>

        <p className="text-slate-500 text-sm">
          &copy; {currentYear} Anish Kumar. All rights reserved. <br/>
          Built with React & Tailwind CSS.
        </p>

      </div>
    </footer>
  );
};

export default Footer;
