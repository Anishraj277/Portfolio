import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const educationData = [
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
];

const Education = () => {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-slate-900/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            My <span className="text-cyan-400">Education</span>
          </h2>
        </motion.div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-700 before:to-transparent">
          {educationData.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-slate-900 bg-cyan-500 text-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow flex-col">
                <GraduationCap className="w-5 h-5" />
              </div>

              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-6 rounded-xl group-hover:border-cyan-500/50 transition-colors">
                <div className="flex flex-col sm:flex-row justify-between mb-2">
                  <h3 className="font-bold text-white text-xl">{item.title}</h3>
                  <span className="text-cyan-400 text-sm font-medium mt-1 sm:mt-0">{item.date}</span>
                </div>
                <div className="text-slate-300 font-medium mb-1">{item.subtitle}</div>
                <div className="text-slate-400 text-sm mb-3"><i className="fas fa-map-marker-alt mr-2"></i>{item.location}</div>
                <ul className="list-disc leading-relaxed text-slate-400 space-y-1 text-sm ml-4">
                  {item.bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Education;
