'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { Target, Eye, Lightbulb, Users, Globe, Shield, Sparkles } from 'lucide-react';

const values = [
  {
    icon: Lightbulb,
    title: 'AI-First Innovation',
    description: 'We build with artificial intelligence at the core, not as an afterthought. Every feature is designed to leverage AI for smarter procurement.',
  },
  {
    icon: Shield,
    title: 'Trust & Transparency',
    description: 'Every AI decision comes with a clear explanation. No black boxes — your team always understands why a vendor was recommended.',
  },
  {
    icon: Users,
    title: 'Customer Obsession',
    description: 'We build what procurement teams actually need, not what looks good in demos. Real problems, real solutions.',
  },
  {
    icon: Globe,
    title: 'Global Scale, Local Insight',
    description: 'Built for enterprises worldwide with deep understanding of regional procurement practices and compliance requirements.',
  },
];

const timeline = [
  { year: '2024', event: 'Delvion.ai founded with a vision to transform procurement with AI' },
  { year: '2024', event: 'Launched AI-powered RFQ management platform — our first product' },
  { year: '2025', event: 'AI Agent for autonomous procurement goes live' },
  { year: '2025', event: 'Expanding to full Supply Chain Management SaaS platform' },
  { year: 'Next', event: 'Vendor marketplace, predictive analytics, and global expansion' },
];

export default function AboutPage() {
  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="orb orb-blue w-[500px] h-[500px] -top-40 -right-40" />
        <div className="orb orb-purple w-[400px] h-[400px] bottom-0 -left-40" />
        <div className="absolute inset-0 grid-pattern" />

        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="tag-pill inline-flex mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>About Delvion</span>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white mb-8 tracking-tight">
              We&apos;re building the
              <br />
              <span className="gradient-text">future of procurement</span>
            </h1>
            <p className="text-xl text-midnight-300 max-w-2xl mx-auto leading-relaxed">
              Delvion.ai was born from a simple observation: procurement teams deserve 
              better tools. We&apos;re building the AI-native platform that makes every 
              sourcing decision smarter, faster, and more transparent.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-10 rounded-2xl"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center mb-6">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h2 className="font-display text-2xl font-bold text-white mb-4">Our Mission</h2>
              <p className="text-midnight-300 leading-relaxed">
                To democratize intelligent procurement by giving every organization — 
                from growing startups to large enterprises — access to AI-powered tools 
                that eliminate waste, reduce costs, and make supply chain decisions transparent.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass-card p-10 rounded-2xl"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-midnight-400 to-midnight-600 flex items-center justify-center mb-6">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <h2 className="font-display text-2xl font-bold text-white mb-4">Our Vision</h2>
              <p className="text-midnight-300 leading-relaxed">
                A world where AI handles the complexity of supply chain management so 
                that procurement professionals can focus on strategic relationships, 
                innovation, and driving real business value.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-6 tracking-tight">
              What drives us
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card glass-card-hover p-6 rounded-2xl"
              >
                <value.icon className="w-8 h-8 text-brand-400 mb-4" />
                <h3 className="font-display text-lg font-bold text-white mb-3">{value.title}</h3>
                <p className="text-sm text-midnight-300 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-6 tracking-tight">
              Our journey
            </h2>
          </motion.div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-surface-border" />

            <div className="space-y-8">
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-6 items-start"
                >
                  <div className="relative z-10 w-12 h-12 rounded-full bg-surface-elevated border-2 border-brand-500/30 flex items-center justify-center flex-shrink-0">
                    <span className="font-mono text-xs text-brand-400 font-bold">{item.year}</span>
                  </div>
                  <div className="glass-card p-5 rounded-xl flex-1">
                    <p className="text-midnight-200 text-sm">{item.event}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-12 rounded-3xl"
          >
            <h2 className="font-display text-3xl font-extrabold text-white mb-4">
              Want to join the journey?
            </h2>
            <p className="text-midnight-300 mb-8">
              We&apos;re always looking for talented people passionate about AI and supply chain.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-brand-600 to-brand-500 text-white font-semibold rounded-xl hover:from-brand-500 hover:to-brand-400 transition-all duration-300 btn-glow"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
