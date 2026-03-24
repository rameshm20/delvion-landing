'use client';

import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, CheckCircle2, Zap, Target, TrendingUp } from 'lucide-react';

const steps = [
  {
    step: '01',
    title: 'Create & Configure',
    description: 'Set up your RFQ with items, quantities, and specifications. AI suggests optimal parameters based on historical data.',
    icon: Zap,
    features: ['Smart item suggestions', 'Auto-fill specifications', 'Template library'],
  },
  {
    step: '02',
    title: 'AI Finds Best Vendors',
    description: 'Our AI agent analyzes vendor scores, experience, and capability to match the perfect suppliers for your requirements.',
    icon: Target,
    features: ['Vendor scoring engine', 'Experience matching', 'Risk assessment'],
  },
  {
    step: '03',
    title: 'Automated Bidding & Revision',
    description: 'AI handles bid collection, comparison, revision rounds, and splitting — negotiating the best possible deal automatically.',
    icon: TrendingUp,
    features: ['Auto-revision cycles', 'Split RFQ optimization', 'Price benchmarking'],
  },
];

export default function HowItWorks() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="orb orb-emerald w-[500px] h-[500px] top-0 left-1/2 -translate-x-1/2 opacity-10" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="tag-pill inline-flex mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>How Delvion Works</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">
            AI does the heavy lifting
          </h2>
          <p className="text-lg text-midnight-300 max-w-2xl mx-auto">
            Three steps to transform your procurement from manual chaos 
            to intelligent automation.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="space-y-8 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="relative"
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-8 h-px bg-gradient-to-r from-surface-border to-transparent z-10" />
              )}

              <div className="glass-card p-8 rounded-2xl glass-card-hover shine h-full">
                {/* Step number */}
                <div className="flex items-center gap-4 mb-6">
                  <span className="font-mono text-sm text-brand-400 font-bold">{step.step}</span>
                  <div className="h-px flex-1 bg-surface-border" />
                  <div className="w-10 h-10 rounded-lg bg-brand-600/10 border border-brand-500/20 flex items-center justify-center">
                    <step.icon className="w-5 h-5 text-brand-400" />
                  </div>
                </div>

                <h3 className="font-display text-2xl font-bold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-midnight-300 mb-6 leading-relaxed">
                  {step.description}
                </p>

                <div className="space-y-2">
                  {step.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm text-midnight-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <a
            href="/features"
            className="group inline-flex items-center gap-2 text-brand-400 hover:text-brand-300 font-semibold transition-colors"
          >
            Explore all features
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
