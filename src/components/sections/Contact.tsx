import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone } from 'lucide-react';
import { toast } from 'sonner';

const contactSchema = z.object({
  name: z.string().min(2, 'Name is too short'),
  email: z.string().email('Invalid email address'),
  message: z.string().min(10, 'Message is too short'),
});

type ContactForm = z.infer<typeof contactSchema>;

export const Contact: React.FC = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactForm) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log(data);
    toast.success('Message sent successfully!');
    reset();
  };

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-bold mb-8 italic uppercase tracking-tighter">Let's build <br /> something great.</h2>
            <p className="text-xl text-muted-foreground mb-12">
              Currently open to internship opportunities, freelance projects, or just a friendly chat about AI and tech.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-secondary/50 backdrop-blur-sm border border-border rounded-2xl text-blue-500">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground uppercase tracking-widest">Email</div>
                  <div className="text-lg font-bold">hello@alexdev.io</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-4 bg-secondary/50 backdrop-blur-sm border border-border rounded-2xl text-purple-500">
                  <Phone size={24} />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground uppercase tracking-widest">Phone</div>
                  <div className="text-lg font-bold">+1 (555) 000-0000</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-4 bg-secondary/50 backdrop-blur-sm border border-border rounded-2xl text-pink-500">
                  <MapPin size={24} />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground uppercase tracking-widest">Location</div>
                  <div className="text-lg font-bold">San Francisco, CA</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-card border border-border p-8 rounded-3xl shadow-xl"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input
                  {...register('name')}
                  className={`w-full p-4 bg-secondary/50 border border-border rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all ${errors.name ? 'ring-2 ring-red-500' : ''}`}
                  placeholder="John Doe"
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  {...register('email')}
                  className={`w-full p-4 bg-secondary/50 border border-border rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all ${errors.email ? 'ring-2 ring-red-500' : ''}`}
                  placeholder="john@example.com"
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  {...register('message')}
                  rows={4}
                  className={`w-full p-4 bg-secondary/50 border border-border rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all ${errors.message ? 'ring-2 ring-red-500' : ''}`}
                  placeholder="How can I help you?"
                />
                {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-primary text-primary-foreground font-bold rounded-2xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <Send size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};