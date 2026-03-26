import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Linkedin, Github, Download } from 'lucide-react';

const resumeData = {
  education: [
    {
      title: 'Lovely Professional University',
      subtitle: 'Bachelor of Technology - Computer Science and Engineering',
      date: "Since Aug' 23",
      location: 'Punjab, India',
      bullets: ['CGPA: 7.02']
    },
    {
      title: 'DAV Hehal',
      subtitle: 'Intermediate',
      date: "Jun' 21 - Apr' 22",
      location: 'Ranchi, Jharkhand',
      bullets: ['Percentage: 81.6%']
    },
    {
      title: 'Vikas Vidyalaya',
      subtitle: 'Matriculation',
      date: "Jun' 19 - Apr' 20",
      location: 'Ranchi, Jharkhand',
      bullets: ['Percentage: 91%']
    }
  ],
  skills: [
    {
      title: 'Languages',
      bullets: ['C/C++, JavaScript, Java, Python']
    },
    {
      title: 'Frameworks & Libraries',
      bullets: ['ReactJS, NodeJS, Express, HTML and CSS, Bootstrap']
    },
    {
      title: 'Tools & Platforms',
      bullets: ['MySQL, MongoDB, Git, GitHub, Figma']
    },
    {
      title: 'Core CS Fundamentals',
      bullets: ['DBMS, OS, SQL, OOPs']
    },
    {
      title: 'Soft Skills',
      bullets: ['Time Management, Leadership, Problem-Solving, Adaptability, Quick Learner']
    }
  ],
  projects: [
    {
      tag: 'POWER BI',
      title: 'Plane Crash Dashboard',
      date: "Oct' 25 - Dec' 25",
      subtitle: 'GitHub',
      bullets: [
        'Examined 1,078+ historical aviation accidents across 114 countries using Power BI, transforming raw Kaggle data into an interactive, multi-page dashboard to reveal global aviation safety patterns.',
        'Processed and cleaned 100% of raw crash records by removing nulls, duplicates, and inconsistent values using Power Query.',
        'Determined human error as the primary crash cause, contributing to the highest fatality impact.',
        'Designed KPI-driven dashboards showcasing key metrics such as average 11.25 fatalities per crash.'
      ]
    },
    {
      tag: 'EXCEL',
      title: 'Infectious Disease Analysis Dashboard',
      date: "Mar' 25 - May' 25",
      subtitle: 'GitHub',
      bullets: [
        'Analyzed California infectious disease data (2001-2015) to identify high-risk regions, trends, and seasonality patterns.',
        'Cleaned and transformed raw data using Excel formulas and Power Query.',
        'Built an interactive Excel dashboard using Pivot Tables, Charts, Slicers, Conditional Formatting, and automated KPIs.',
        'Identified Campylobacteriosis & Shigellosis as highest-incidence diseases.'
      ]
    },
    {
      tag: 'JAVA',
      title: 'Event Reminder Application',
      date: "Mar' 25 - Apr' 25",
      subtitle: 'GitHub',
      bullets: [
        'Developed a Java-based event reminder application that allows users to create, update, and manage scheduled reminders.',
        'Implemented a multi-threaded Reminder Manager using java.util.concurrent to execute parallel reminders with zero delay.',
        'Designed event-driven scheduling logic using Java Collections Framework.',
        'Achieved 100% accurate trigger execution during stress-testing with 50+ simultaneous events.'
      ]
    }
  ],
  extracurricular: [
    {
      tag: 'SUMMER TRAINING',
      title: 'Complete Interview Preparation',
      date: "Jun' 25 - Jul' 25",
      subtitle: 'Cipher School / Java Bootcamp',
      bullets: [
        'Strengthened proficiency in core and advanced Data Structures and Algorithms including Arrays, Linked Lists, Trees, Graphs, Heaps, and DP.',
        'Solved extensive LeetCode problems focusing on algorithmic thinking and performance optimization.',
        'Enhanced coding efficiency through competitive programming challenges and debugging exercises.'
      ]
    },
    {
      tag: 'ACHIEVEMENT',
      title: 'Competitive Programming',
      date: "Aug' 25 - Sep' 25",
      subtitle: 'LeetCode',
      bullets: [
        'Solved 250+ coding problems across LeetCode, sharpening problem-solving skills.',
        'Achieved 5-star rating on LeetCode with strong competitive programming performance.'
      ]
    }
  ],
  certificates: [
    {
      tag: 'INFOSYS SPRINGBOARD',
      title: 'ChatGPT-4 Prompt Engineering: ChatGPT Generative AI & LLM',
      date: "Jun' 25",
      subtitle: 'Infosys',
      bullets: []
    },
    {
      tag: 'INFOSYS SPRINGBOARD',
      title: 'Introduction to Python',
      date: "Jun' 24",
      subtitle: 'Infosys',
      bullets: []
    }
  ]
};

const TABS = [
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'extracurricular', label: 'Extracurricular' },
  { id: 'certificates', label: 'Certificates' }
];

export default function Resume() {
  const [activeTab, setActiveTab] = useState('education');

  return (
    <section id="resume" className="py-24 relative overflow-hidden bg-slate-900/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header section matching screenshot */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-primary text-slate-200 mb-8 inline-block">
            My <span className="text-gradient border-b-4 border-indigo-500 pb-1">Resume</span>
          </h2>
          
          <div className="flex flex-wrap justify-center gap-4 mb-4 text-slate-300 text-sm md:text-base">
            <a href="mailto:anishkumarraj277@gmail.com" className="flex items-center gap-2 bg-[#1e293b]/70 border border-slate-700/50 rounded-full px-4 py-2 hover:bg-slate-800 transition-colors">
              <Mail className="w-4 h-4 text-[#ffb0b0]" /> anishkumarraj277@gmail.com
            </a>
            <a href="tel:+918825134902" className="flex items-center gap-2 bg-[#1e293b]/70 border border-slate-700/50 rounded-full px-4 py-2 hover:bg-slate-800 transition-colors">
              <Phone className="w-4 h-4 text-[#7581ff]" /> +91-8825134902
            </a>
            <a href="https://linkedin.com/in/aAnishkumar277" className="flex items-center gap-2 bg-[#1e293b]/70 border border-slate-700/50 rounded-full px-4 py-2 hover:bg-slate-800 transition-colors">
              <Linkedin className="w-4 h-4 text-slate-400" /> LinkedIn
            </a>
            <a href="https://github.com/Anishraj277" className="flex items-center gap-2 bg-[#1e293b]/70 border border-slate-700/50 rounded-full px-4 py-2 hover:bg-slate-800 transition-colors">
              <Github className="w-4 h-4 text-[#4ed9f5]" /> GitHub
            </a>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-10 border-b border-slate-800 pb-2">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-2 rounded-md font-medium text-sm md:text-base transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Section */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {activeTab === 'skills' ? (
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   {resumeData.skills.map((item, idx) => (
                     <div key={idx} className="bg-[#151b2c] p-6 border border-slate-800 rounded-lg hover:border-slate-600 transition-colors">
                       <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                       <p className="text-slate-400 leading-relaxed font-mono text-sm tracking-tight">{item.bullets[0]}</p>
                     </div>
                   ))}
                 </div>
              ) : (
                resumeData[activeTab].map((item, idx) => (
                  <div key={idx} className="bg-[#151b2c] p-6 md:p-8 border border-slate-800 rounded-lg shadow-sm hover:border-[#404bfa]/50 transition-colors duration-300">
                    <div className="flex flex-col md:flex-row justify-between mb-4 items-start md:items-center">
                      {item.tag && <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2 md:mb-0 block">{item.tag}</span>}
                      {item.date && <span className="text-xs font-bold text-indigo-300 bg-indigo-500/10 px-3 py-1.5 rounded-full md:ml-auto border border-indigo-500/20">{item.date}</span>}
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white font-primary mb-1">{item.title}</h3>
                    
                    <p className="text-slate-400 text-sm md:text-base mb-4 font-medium">
                      {item.subtitle} {item.location ? `| ${item.location}` : ''}
                    </p>
                    
                    {item.bullets && item.bullets.length > 0 && (
                      <ul className="list-disc leading-relaxed text-slate-300 space-y-2 text-sm md:text-base ml-4 marker:text-slate-600">
                        {item.bullets.map((bullet, i) => (
                          <li key={i}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Download Resume Button Bottom */}
        <div className="mt-12 flex justify-center">
            <a 
              href="/Anish_Kumar_Resume.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-[#404bfa] hover:bg-[#343ce0] text-white px-8 py-3 rounded-md font-medium text-lg flex items-center gap-2 shadow-[0_0_20px_rgba(64,75,250,0.4)] transition-all"
            >
              <Download className="w-5 h-5" /> View Resume
            </a>
        </div>

      </div>
    </section>
  );
}
