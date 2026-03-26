import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Building2, Target, Award, Code2, Database, Terminal } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            About <span className="text-gradient">Me</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT SIDE */}
          <div className="lg:col-span-4 space-y-8">
            {/* Card 1: Quick Facts */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-card p-8 group hover:-translate-y-1 transition-all duration-300"
            >
              <h3 className="text-xl font-bold text-white font-primary mb-6 flex items-center gap-2">
                <Target className="w-5 h-5 text-indigo-400" /> Quick Facts
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-sm text-slate-400">Location</span>
                    <span className="text-slate-200 font-medium tracking-wide">Bihar, India</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <GraduationCap className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-sm text-slate-400">Education</span>
                    <span className="text-slate-200 font-medium tracking-wide">B.Tech in Computer Science and Engineering</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Building2 className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-sm text-slate-400">University</span>
                    <span className="text-slate-200 font-medium tracking-wide">Lovely Professional University</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Award className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-sm text-slate-400">Current CGPA</span>
                    <span className="text-slate-200 font-medium tracking-wide">7.02</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Code2 className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-sm text-slate-400">Focus Area</span>
                    <span className="text-slate-200 font-medium tracking-wide">Data Science and Analytics</span>
                  </div>
                </li>
              </ul>
            </motion.div>

            {/* Card 2: When I'm Not Coding */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="glass-card p-8 group hover:-translate-y-1 transition-all duration-300"
            >
              <h3 className="text-xl font-bold text-white font-primary mb-6">When I'm Not Coding</h3>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.8)]"></div> Problem Solving on LeetCode</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.8)]"></div> Exploring Data Analytics</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.8)]"></div> Learning New Technologies</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.8)]"></div> Building Personal Projects</li>
              </ul>
            </motion.div>
          </div>

          {/* RIGHT SIDE */}
          <div className="lg:col-span-8 space-y-8">
            
            <div className="space-y-8">
              {/* Card 1: My Journey */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="glass-card p-8 md:p-10 group hover:-translate-y-1 transition-all duration-300"
              >
                <h3 className="text-2xl font-bold text-white font-primary mb-6">My Journey</h3>
                <p className="text-slate-300 leading-relaxed text-lg mb-5">
                  Hello! I'm <strong className="text-indigo-400 font-semibold">Anish Kumar</strong>, a Computer Science and Engineering student at <strong className="text-white font-medium">Lovely Professional University</strong>.
                </p>
                <p className="text-slate-300 leading-relaxed text-lg mb-5">
                  I am passionate about <strong className="text-white font-medium">data analytics, software development, and solving complex problems through programming</strong>. My journey in technology started with curiosity about how software works and has grown into a strong interest in <strong className="text-white font-medium">building interactive dashboards, developing scalable applications, and improving problem-solving skills through competitive programming</strong>.
                </p>
                <p className="text-slate-300 leading-relaxed text-lg">
                  I enjoy working with tools like <strong className="text-white font-medium">Power BI, Excel, Java, and modern web technologies</strong> to create meaningful and efficient solutions. I continuously focus on strengthening my <strong className="text-white font-medium">data analysis skills and core computer science fundamentals</strong> while building real-world projects.
                </p>
              </motion.div>

              {/* Card 2: My Approach */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="glass-card p-8 md:p-10 group hover:-translate-y-1 transition-all duration-300"
              >
                <h3 className="text-2xl font-bold text-white font-primary mb-6">My Approach</h3>
                <p className="text-slate-300 leading-relaxed text-lg mb-5">
                  I believe in building technology that is not only functional but also impactful. My approach focuses on <strong className="text-white font-medium">writing clean code, solving problems efficiently, and building scalable solutions</strong>.
                </p>
                <p className="text-slate-300 leading-relaxed text-lg">
                  I enjoy combining <strong className="text-white font-medium">data analytics with software development</strong> to create systems that provide insights and improve decision making. I strongly believe in <strong className="text-white font-medium">continuous learning, hands-on project building, and improving problem-solving abilities through competitive programming</strong>.
                </p>
              </motion.div>
            </div>

            {/* RIGHT SIDE EXTRA SKILL CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="glass-card p-6 flex flex-col items-center justify-center text-center hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center mb-4">
                  <Database className="w-8 h-8" />
                </div>
                <h4 className="text-white font-bold font-primary mb-2">Data Analytics</h4>
                <p className="text-sm text-slate-400">Power BI, Excel, SQL</p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="glass-card p-6 flex flex-col items-center justify-center text-center hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-purple-500/10 text-purple-400 flex items-center justify-center mb-4">
                  <Terminal className="w-8 h-8" />
                </div>
                <h4 className="text-white font-bold font-primary mb-2">Problem Solving</h4>
                <p className="text-sm text-slate-400">Java, C++, Competitive Programming</p>
              </motion.div>
            </div>

          </div>
          
        </div>
      </div>
    </section>
  );
};

export default About;

