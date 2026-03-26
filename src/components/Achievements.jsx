import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star } from 'lucide-react';

const achievementsData = [
  {
    icon: <Trophy className="w-8 h-8 text-yellow-400" />,
    title: '250+ Coding Problems Solved',
    description: 'Solved over 250 algorithmic challenges across LeetCode, significantly sharpening problem-solving skills and DSA mastery.',
    date: "Aug' 25"
  },
  {
    icon: <Star className="w-8 h-8 text-indigo-400" />,
    title: 'Production-Level Projects',
    description: 'Built 3+ production-level projects including a Power BI dashboard analyzing 1M+ records and a Java-based event reminder system.',
    date: "Sep' 25"
  }
];

const Achievements = () => {
  return (
    <section id="achievements" className="py-24 relative overflow-hidden bg-slate-900/30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            Key <span className="text-gradient">Achievements</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {achievementsData.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-card p-8 rounded-xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-500/10 to-transparent rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
              
              <div className="flex items-start gap-6 relative z-10">
                <div className="p-4 rounded-full bg-slate-800/80 border border-slate-700 shrink-0 shadow-lg">
                  {item.icon}
                </div>
                <div>
                  <div className="text-sm font-bold text-indigo-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                    {item.date} <div className="w-8 h-[1px] bg-indigo-500/50"></div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Achievements;

