import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Machine Learning',
    skills: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'NLP', 'Computer Vision', 'Reinforcement Learning'],
  },
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Three.js'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Python/FastAPI', 'Go', 'PostgreSQL', 'Redis', 'GraphQL'],
  },
  {
    title: 'Tools & DevOps',
    skills: ['Docker', 'AWS', 'Kubernetes', 'CI/CD', 'Git', 'Linux'],
  },
];

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold mb-16 text-center italic uppercase tracking-tighter">Tech Stack</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-8 bg-card border border-border rounded-3xl"
            >
              <h3 className="text-xl font-bold mb-6 text-blue-500">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors text-sm rounded-xl cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};