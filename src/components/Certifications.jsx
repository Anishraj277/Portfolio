import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';

const certificationsData = [
  {
    title: 'ChatGPT-4 Prompt Engineering: ChatGPT Generative AI & LLM',
    issuer: 'Infosys Springboard',
    date: "Jun' 25",
    skills: 'Prompt Engineering, LLMs, AI Concepts',
    link: '/project/chatgpt-cert.pdf',
    image: '/project/chatgpt-img.png'
  },
  {
    title: 'Introduction to Python',
    issuer: 'Infosys',
    date: "Jun' 24",
    skills: 'Python Basics, Data Structures, Algorithms',
    link: '/project/final%20certificate%20111111.pdf',
    image: '/project/final-certificate-img.png'
  }
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-24 relative overflow-hidden bg-slate-900/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            My <span className="text-gradient">Certifications</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certificationsData.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative group h-72 sm:h-64 rounded-2xl cursor-pointer perspective-1000"
            >
              <div className="w-full h-full transition-all duration-700 transform-style-3d group-hover:rotate-y-180">
                
                {/* FRONT SIDE (Certificate Image or Icon) */}
                <div className="absolute inset-0 w-full h-full backface-hidden glass-card rounded-2xl overflow-hidden border border-slate-700/50 shadow-xl">
                  {cert.image ? (
                    <>
                      <img src={cert.image} alt={cert.title} className="w-full h-full object-cover opacity-90" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        <h3 className="text-lg font-bold text-white">{cert.issuer}</h3>
                        <span className="text-slate-300 text-sm">{cert.date}</span>
                      </div>
                    </>
                  ) : (
                    <div className="w-full h-full flex flex-col justify-center items-center text-center p-8 bg-slate-800/20">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center mb-6 border border-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
                        <Award className="w-8 h-8 text-indigo-400" />
                      </div>
                      <h3 className="text-2xl font-bold text-white tracking-wide">{cert.issuer}</h3>
                      <div className="mt-4 flex items-center gap-2">
                        <div className="h-[1px] w-8 bg-slate-600"></div>
                        <span className="text-slate-400 font-medium text-sm">{cert.date}</span>
                        <div className="h-[1px] w-8 bg-slate-600"></div>
                      </div>
                    </div>
                  )}
                </div>

                {/* BACK SIDE (Certificate Details & Link) */}
                <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between border border-indigo-500/30 shadow-[0_0_30px_rgba(99,102,241,0.1)] bg-gradient-to-br from-slate-900/95 to-slate-800/95">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-4 leading-snug">{cert.title}</h3>
                    
                    <div className="space-y-2 mb-4">
                      <p className="text-xs text-indigo-400 uppercase tracking-widest font-bold">Skills Acquired</p>
                      <ul className="flex flex-wrap gap-2 block text-xs">
                        {cert.skills.split(', ').map((skill, i) => (
                          <li key={i} className="text-slate-300 bg-slate-800/80 px-2 py-1 rounded border border-slate-700">
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <a 
                    href={cert.link} 
                    onClick={(e) => cert.link === '#' && e.preventDefault()} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-xl font-bold transition-all ${
                      cert.link !== '#' 
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25 hover:opacity-90' 
                        : 'bg-slate-800/50 text-slate-500 cursor-not-allowed border border-slate-700'
                    }`}
                  >
                    View Certificate <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Certifications;
