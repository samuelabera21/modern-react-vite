import React from 'react';
import { Terminal, Github, Linkedin, Twitter, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-primary text-primary-foreground rounded-lg">
              <Terminal size={20} />
            </div>
            <span className="font-bold text-xl tracking-tighter">ALEX.DEV</span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors"><Github size={20} /></a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors"><Twitter size={20} /></a>
          </div>

          <div className="text-sm text-muted-foreground flex items-center gap-1">
            Made with <Heart size={14} className="text-red-500 fill-red-500" /> in Silicon Valley
          </div>
        </div>
        <div className="mt-8 text-center text-xs text-muted-foreground opacity-50">
          © {new Date().getFullYear()} Alex Dev. All rights reserved.
        </div>
      </div>
    </footer>
  );
};