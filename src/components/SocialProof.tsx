'use client';

import { motion } from 'framer-motion';

const stats = [
  { value: '10x', label: 'Faster RFQ Processing' },
  { value: '40%', label: 'Cost Savings on Average' },
  { value: '99.2%', label: 'Vendor Match Accuracy' },
  { value: '3min', label: 'AI Bid Analysis Time' },
];

export default function SocialProof() {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center p-6 glass-card rounded-2xl glass-card-hover"
            >
              <div className="stat-number text-4xl lg:text-5xl gradient-text-brand mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-midnight-400 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trusted by */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 text-center"
        >
          <p className="text-sm text-midnight-400 font-medium uppercase tracking-widest mb-8">
            Trusted by forward-thinking enterprises
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16 opacity-40">
            {['TechCorp', 'GlobalMfg', 'BuildPro', 'SupplyEdge', 'MetalWorks', 'InfraCo'].map((company) => (
              <div
                key={company}
                className="text-lg lg:text-xl font-display font-bold text-midnight-300 tracking-wider"
              >
                {company}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
