import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail, ChevronDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] animate-pulse delay-700" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/50 backdrop-blur-sm border border-border text-sm font-medium mb-6 text-blue-500">
              Available for Internships & Projects
            </span>
            <h1 className="text-5xl md:text-8xl font-bold tracking-tighter leading-tight mb-6">
              Engineering the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">
                Future of AI.
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
              Software Engineering student specializing in building high-performance AI models and modern full-stack applications.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-2xl flex items-center gap-2 hover:scale-105 transition-transform"
              >
                View Projects <ArrowRight size={20} />
              </a>
              <div className="flex items-center gap-3">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-4 bg-secondary/50 backdrop-blur-sm border border-border rounded-2xl hover:bg-secondary transition-colors">
                  <Github size={24} />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-4 bg-secondary/50 backdrop-blur-sm border border-border rounded-2xl hover:bg-secondary transition-colors">
                  <Linkedin size={24} />
                </a>
                <a href="mailto:hello@example.com" className="p-4 bg-secondary/50 backdrop-blur-sm border border-border rounded-2xl hover:bg-secondary transition-colors">
                  <Mail size={24} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 opacity-50">
          <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
          <ChevronDown className="animate-bounce" size={20} />
        </div>
      </motion.div>
    </section>
  );
};