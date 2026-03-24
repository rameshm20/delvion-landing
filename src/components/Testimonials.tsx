'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Delvion's AI agent reduced our RFQ processing time from 2 weeks to 2 days. The vendor scoring is incredibly accurate.",
    name: 'Rajesh Kumar',
    role: 'Head of Procurement',
    company: 'TechCorp Industries',
    rating: 5,
  },
  {
    quote: "The agreement analysis feature alone saved us from three problematic vendor contracts. It's like having a legal advisor built into your procurement tool.",
    name: 'Priya Sharma',
    role: 'Supply Chain Director',
    company: 'GlobalMfg Ltd',
    rating: 5,
  },
  {
    quote: "We achieved 35% cost savings in our first quarter using Delvion. The AI bid analysis gives us confidence in every decision we make.",
    name: 'Anil Patel',
    role: 'CPO',
    company: 'BuildPro Enterprises',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="orb orb-blue w-[400px] h-[400px] top-20 left-1/4 opacity-8" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-6 tracking-tight">
            Loved by procurement
            <br />
            <span className="gradient-text">leaders everywhere</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 rounded-2xl glass-card-hover relative"
            >
              <Quote className="w-8 h-8 text-brand-500/20 mb-4" />
              
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>

              <p className="text-midnight-200 mb-6 leading-relaxed text-sm">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500 to-midnight-500 flex items-center justify-center text-white font-display font-bold text-sm">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-midnight-400">{t.role}, {t.company}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
