'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Play, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 grid-pattern" />
      <div className="orb orb-blue w-[600px] h-[600px] -top-40 -right-40" />
      <div className="orb orb-purple w-[500px] h-[500px] bottom-0 -left-40" />
      <div className="orb orb-emerald w-[300px] h-[300px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      
      {/* Animated grid lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ y: [0, -60] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 grid-pattern opacity-30"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20">
        <div className="text-center max-w-5xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex mb-8"
          >
            <div className="tag-pill">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI-Powered Procurement Platform</span>
            </div>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl lg:text-8xl font-extrabold leading-[0.95] tracking-tight mb-8"
          >
            <span className="text-white">Smarter</span>
            <br />
            <span className="gradient-text">Procurement,</span>
            <br />
            <span className="text-white">Powered by </span>
            <span className="relative inline-block">
              <span className="gradient-text-brand">AI</span>
              <motion.span
                className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-brand-500 via-midnight-400 to-emerald-400 rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              />
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg sm:text-xl text-midnight-300 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            From RFQ creation to vendor scoring — Delvion&apos;s AI agents automate 
            your entire procurement lifecycle. Make faster decisions, negotiate better 
            deals, and unlock supply chain intelligence.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
          >
            <Link
              href="/contact"
              className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-brand-600 to-brand-500 text-white font-semibold rounded-2xl hover:from-brand-500 hover:to-brand-400 transition-all duration-300 btn-glow text-base"
            >
              Get Started Free
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/features"
              className="group flex items-center gap-3 px-8 py-4 glass-card text-midnight-200 hover:text-white font-semibold rounded-2xl transition-all duration-300 text-base"
            >
              <Play className="w-4 h-4" />
              Watch Demo
            </Link>
          </motion.div>

          {/* Dashboard preview */}
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="relative mx-auto max-w-5xl"
          >
            <div className="animated-border">
              <div className="relative bg-surface-card rounded-2xl p-1 overflow-hidden">
                {/* Mock dashboard */}
                <div className="bg-surface-dark rounded-xl overflow-hidden">
                  <DashboardPreview />
                </div>
              </div>
            </div>
            
            {/* Glow effect beneath */}
            <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-3/4 h-40 bg-brand-500/20 blur-[100px] rounded-full" />
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-surface-dark to-transparent" />
    </section>
  );
}

function DashboardPreview() {
  return (
    <div className="p-6 space-y-4">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-elevated text-xs text-midnight-400 font-mono">
          delvion.ai/dashboard
        </div>
        <div />
      </div>
      
      {/* Dashboard content */}
      <div className="grid grid-cols-12 gap-4">
        {/* Sidebar */}
        <div className="col-span-2 space-y-3 hidden lg:block">
          {['Dashboard', 'RFQ Manager', 'Vendors', 'AI Agent', 'Analytics'].map((item, i) => (
            <div
              key={item}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                i === 1
                  ? 'bg-brand-600/20 text-brand-300 border border-brand-500/20'
                  : 'text-midnight-400 hover:text-midnight-200'
              }`}
            >
              {item}
            </div>
          ))}
        </div>

        {/* Main content */}
        <div className="col-span-12 lg:col-span-10 space-y-4">
          {/* Stats row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { label: 'Active RFQs', value: '24', change: '+12%', color: 'brand' },
              { label: 'Vendors Scored', value: '156', change: '+8%', color: 'emerald' },
              { label: 'Savings Found', value: '₹2.4M', change: '+23%', color: 'brand' },
              { label: 'AI Actions', value: '89', change: '+45%', color: 'purple' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="glass-card p-4 rounded-xl"
              >
                <div className="text-xs text-midnight-400 mb-1">{stat.label}</div>
                <div className="text-xl font-display font-bold text-white">{stat.value}</div>
                <div className="text-xs text-emerald-400 mt-1">{stat.change}</div>
              </div>
            ))}
          </div>

          {/* Chart area */}
          <div className="glass-card p-4 rounded-xl">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-white">RFQ Performance</span>
              <div className="flex gap-2">
                {['1W', '1M', '3M'].map((period, i) => (
                  <button
                    key={period}
                    className={`px-3 py-1 rounded-md text-xs font-medium ${
                      i === 1 ? 'bg-brand-600/20 text-brand-300' : 'text-midnight-400'
                    }`}
                  >
                    {period}
                  </button>
                ))}
              </div>
            </div>
            {/* Fake chart */}
            <div className="flex items-end gap-1.5 h-32">
              {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88, 50, 92, 68, 78, 85, 72, 90, 82].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ duration: 0.8, delay: 0.8 + i * 0.05 }}
                  className="flex-1 rounded-t-sm"
                  style={{
                    background: `linear-gradient(to top, rgba(42, 147, 255, 0.3), rgba(42, 147, 255, ${0.1 + (h / 200)}))`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
