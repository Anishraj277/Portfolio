import React from 'react';
import { motion } from 'framer-motion';

const skillsData = [
  { name: 'Python', percentage: 85, category: 'Languages' },
  { name: 'Java', percentage: 80, category: 'Languages' },
  { name: 'C/C++', percentage: 85, category: 'Languages' },
  { name: 'Power BI', percentage: 75, category: 'Tools' },
  { name: 'Excel', percentage: 85, category: 'Tools' },
  { name: 'Git & GitHub', percentage: 90, category: 'Tools' },
  { name: 'JavaScript', percentage: 90, category: 'Languages' },
  { name: 'React', percentage: 85, category: 'Libraries' },
  { name: 'Tailwind CSS', percentage: 90, category: 'Frameworks' },
  { name: 'Node.js', percentage: 80, category: 'Backend' },
  { name: 'MySQL', percentage: 85, category: 'Databases' },
  { name: 'MongoDB', percentage: 80, category: 'Databases' },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-900/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            Technical <span className="text-gradient">Skills</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillsData.map((skill, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="glass-card p-6 rounded-xl hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold text-xl shadow-inner">
                    {skill.name.charAt(0)}
                  </div>
                  <h3 className="font-bold text-white text-lg tracking-wide">{skill.name}</h3>
                </div>
                <span className="text-indigo-400 font-semibold">{skill.percentage}%</span>
              </div>
              
              {/* Progress Bar */}
              <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden mb-2">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.percentage}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 + (idx * 0.05) }}
                  className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full"
                ></motion.div>
              </div>
              
              <div className="text-right">
                <span className="text-xs text-slate-500 uppercase tracking-widest font-semibold">{skill.category}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
