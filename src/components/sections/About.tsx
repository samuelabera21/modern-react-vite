import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Code, Cpu, Database } from 'lucide-react';

const stats = [
  { label: 'GPA', value: '3.9/4.0' },
  { label: 'Projects', value: '25+' },
  { label: 'Languages', value: '6+' },
  { label: 'Coffee/Day', value: '∞' },
];

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden border-4 border-white/10 aspect-square lg:aspect-auto lg:h-[600px]">
              <img
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/b53cae71-1cff-42a4-bf68-23bac74473cb/profile-picture-b998d135-1772288011313.webp"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-500/5 blur-3xl" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-500/5 blur-3xl" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-8 italic uppercase tracking-tighter">Passionate about solving complex problems with code.</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Currently pursuing a Computer Science degree with a focus on Artificial Intelligence. I bridge the gap between complex ML models and user-centric web applications.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <div className="flex gap-4 p-5 bg-secondary/30 backdrop-blur-sm border border-border rounded-2xl">
                <div className="text-blue-500"><Brain size={32} /></div>
                <div>
                  <h4 className="font-bold mb-1">AI & ML</h4>
                  <p className="text-sm text-muted-foreground">Deep Learning, NLP, Computer Vision</p>
                </div>
              </div>
              <div className="flex gap-4 p-5 bg-secondary/30 backdrop-blur-sm border border-border rounded-2xl">
                <div className="text-purple-500"><Code size={32} /></div>
                <div>
                  <h4 className="font-bold mb-1">Web Development</h4>
                  <p className="text-sm text-muted-foreground">React, Node.js, Next.js</p>
                </div>
              </div>
              <div className="flex gap-4 p-5 bg-secondary/30 backdrop-blur-sm border border-border rounded-2xl">
                <div className="text-pink-500"><Cpu size={32} /></div>
                <div>
                  <h4 className="font-bold mb-1">Architecture</h4>
                  <p className="text-sm text-muted-foreground">System Design, Microservices</p>
                </div>
              </div>
              <div className="flex gap-4 p-5 bg-secondary/30 backdrop-blur-sm border border-border rounded-2xl">
                <div className="text-green-500"><Database size={32} /></div>
                <div>
                  <h4 className="font-bold mb-1">Cloud</h4>
                  <p className="text-sm text-muted-foreground">AWS, Supabase, Docker</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <div key={i}>
                  <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};