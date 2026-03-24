'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Zap } from 'lucide-react';

export default function CTA() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="orb orb-blue w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-15" />
      <div className="orb orb-purple w-[400px] h-[400px] bottom-0 right-0 opacity-10" />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-12 lg:p-16 rounded-3xl animated-border"
        >
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-midnight-500 flex items-center justify-center mx-auto mb-8">
            <Zap className="w-8 h-8 text-white" />
          </div>
          
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-6 tracking-tight">
            Ready to transform
            <br />
            your procurement?
          </h2>
          <p className="text-lg text-midnight-300 mb-10 max-w-lg mx-auto">
            Join forward-thinking companies using Delvion.ai to make smarter, 
            faster, and more cost-effective procurement decisions.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-brand-600 to-brand-500 text-white font-semibold rounded-2xl hover:from-brand-500 hover:to-brand-400 transition-all duration-300 btn-glow"
            >
              Start Free Trial
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 text-midnight-200 hover:text-white font-semibold rounded-2xl transition-colors"
            >
              Schedule a Demo
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
