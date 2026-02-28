import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    title: 'AI Research Intern',
    company: 'Neural Labs',
    period: '2023 - Present',
    description: 'Working on optimizing transformer-based models for edge devices. Implementing quantization and pruning techniques.',
  },
  {
    title: 'Full Stack Developer',
    company: 'Tech Startup Inc',
    period: '2022 - 2023',
    description: 'Developed and maintained several React-based web applications. Improved load times by 40% through code splitting and asset optimization.',
  },
  {
    title: 'Teaching Assistant',
    company: 'University of Technology',
    period: '2021 - 2022',
    description: 'Assisted in teaching Data Structures and Algorithms to 100+ undergraduate students.',
  },
];

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-secondary/10">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold mb-16 text-center italic uppercase tracking-tighter">Experience</h2>
        <div className="max-w-3xl mx-auto">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative pl-8 pb-12 border-l border-foreground/10 last:pb-0"
            >
              <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-blue-500" />
              <div className="flex flex-col md:flex-row md:justify-between mb-2">
                <h3 className="text-2xl font-bold">{exp.title}</h3>
                <span className="text-blue-500 font-medium">{exp.period}</span>
              </div>
              <div className="text-lg font-semibold mb-4 text-muted-foreground">{exp.company}</div>
              <p className="text-muted-foreground leading-relaxed">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};