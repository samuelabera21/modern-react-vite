import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'AI Analytics Pro',
    description: 'A comprehensive dashboard for visualizing neural network performance and dataset statistics in real-time.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/b53cae71-1cff-42a4-bf68-23bac74473cb/project-ai-dashboard-49f38f82-1772288016368.webp',
    tags: ['React', 'TensorFlow.js', 'D3.js', 'Tailwind'],
    github: '#',
    link: '#',
  },
  {
    title: 'NeuralVision ML',
    description: 'Open-source library for interactive neural network architectural visualization and debugging.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/b53cae71-1cff-42a4-bf68-23bac74473cb/project-ml-visualization-74dc5a4f-1772288010340.webp',
    tags: ['Python', 'PyTorch', 'React', 'Three.js'],
    github: '#',
    link: '#',
  },
  {
    title: 'TaskMaster AI',
    description: 'Productivity suite with intelligent task prioritization and automated scheduling based on user habits.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/b53cae71-1cff-42a4-bf68-23bac74473cb/project-fullstack-app-17ba802f-1772288011296.webp',
    tags: ['Next.js', 'Prisma', 'PostgreSQL', 'OpenAI'],
    github: '#',
    link: '#',
  },
  {
    title: 'UrbanEye CV',
    description: 'Computer vision application for real-time traffic monitoring and anomaly detection in smart cities.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/b53cae71-1cff-42a4-bf68-23bac74473cb/project-cv-app-46c033a0-1772288010406.webp',
    tags: ['Python', 'OpenCV', 'YOLOv8', 'FastAPI'],
    github: '#',
    link: '#',
  },
];

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-secondary/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4 italic tracking-tighter uppercase">Selected Work</h2>
            <p className="text-muted-foreground max-w-xl">
              A collection of projects that push the boundaries of AI and web technology.
            </p>
          </motion.div>
          <a href="#" className="text-sm font-semibold hover:underline flex items-center gap-2">
            View All Projects <ExternalLink size={16} />
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-card border border-border rounded-3xl overflow-hidden"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-secondary text-xs font-medium rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className="text-muted-foreground mb-6 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex gap-4">
                  <a href={project.github} className="flex items-center gap-2 text-sm font-bold hover:text-blue-500 transition-colors">
                    <Github size={18} /> Code
                  </a>
                  <a href={project.link} className="flex items-center gap-2 text-sm font-bold hover:text-blue-500 transition-colors">
                    <ExternalLink size={18} /> Live Demo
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