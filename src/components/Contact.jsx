import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send } from 'lucide-react';

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      e.target.reset();
      
      // Reset success message
      setTimeout(() => setSubmitted(false), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            My inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="glass-card p-8 flex flex-col items-center justify-center text-center space-y-4 hover:-translate-y-1 transition-transform">
              <div className="w-16 h-16 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-2">
                <Mail className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white font-primary">Email Me</h3>
              <a href="mailto:anishkumarraj277@gmail.com" className="text-slate-400 hover:text-indigo-400 transition-colors">
                anishkumarraj277@gmail.com
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <a 
                href="https://github.com/Anishraj277" 
                target="_blank" 
                rel="noopener noreferrer"
                className="glass-card p-6 flex flex-col items-center text-center space-y-3 hover:border-indigo-500/30 hover:-translate-y-1 transition-all"
              >
                <Github className="w-8 h-8 text-slate-300" />
                <h4 className="font-bold text-white">GitHub</h4>
                <p className="text-sm text-slate-400">Anishraj277</p>
              </a>

              <a 
                href="https://linkedin.com/in/Anishkumar277" 
                target="_blank" 
                rel="noopener noreferrer"
                className="glass-card p-6 flex flex-col items-center text-center space-y-3 hover:border-blue-500/30 hover:-translate-y-1 transition-all"
              >
                <Linkedin className="w-8 h-8 text-blue-400" />
                <h4 className="font-bold text-white">LinkedIn</h4>
                <p className="text-sm text-slate-400">Anishkumar277</p>
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 space-y-6">
              <div className="relative group">
                <input 
                  type="text" 
                  id="name" 
                  required
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors peer"
                  placeholder=" "
                />
                <label 
                  htmlFor="name" 
                  className="absolute left-4 top-3 text-slate-400 pointer-events-none transition-all peer-focus:-top-3 peer-focus:text-xs peer-focus:text-indigo-400 peer-focus:bg-slate-900 peer-focus:px-2 peer-valid:-top-3 peer-valid:text-xs peer-valid:bg-slate-900 peer-valid:px-2"
                >
                  Your Name
                </label>
              </div>

              <div className="relative group">
                <input 
                  type="email" 
                  id="email" 
                  required
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors peer"
                  placeholder=" "
                />
                <label 
                  htmlFor="email" 
                  className="absolute left-4 top-3 text-slate-400 pointer-events-none transition-all peer-focus:-top-3 peer-focus:text-xs peer-focus:text-indigo-400 peer-focus:bg-slate-900 peer-focus:px-2 peer-valid:-top-3 peer-valid:text-xs peer-valid:bg-slate-900 peer-valid:px-2"
                >
                  Your Email
                </label>
              </div>

              <div className="relative group">
                <textarea 
                  id="message" 
                  rows="5" 
                  required
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors peer resize-none"
                  placeholder=" "
                ></textarea>
                <label 
                  htmlFor="message" 
                  className="absolute left-4 top-3 text-slate-400 pointer-events-none transition-all peer-focus:-top-3 peer-focus:text-xs peer-focus:text-indigo-400 peer-focus:bg-slate-900 peer-focus:px-2 peer-valid:-top-3 peer-valid:text-xs peer-valid:bg-slate-900 peer-valid:px-2"
                >
                  Your Message
                </label>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full btn-primary py-4 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">Sending...</span>
                ) : submitted ? (
                  <span className="flex items-center gap-2 text-emerald-400">Message Sent! <CheckCircle className="w-5 h-5"/></span>
                ) : (
                  <span className="flex items-center gap-2">Send Message <Send className="w-5 h-5" /></span>
                )}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;

