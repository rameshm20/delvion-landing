'use client';

import { motion } from 'framer-motion';
import { Bot, ArrowRight, Sparkles } from 'lucide-react';

const agentCapabilities = [
  { action: 'Creating RFQ', detail: 'RFQ-2024-0847 for Steel Plates — 3 items added' },
  { action: 'Scoring Vendors', detail: 'Analyzing 12 vendors — MetalWorks scores 94.2/100' },
  { action: 'Running Revision', detail: 'Auto-revision round 2 — 3 vendors updated pricing' },
  { action: 'Splitting RFQ', detail: 'Optimized split across 2 vendors — ₹4.2L saved' },
  { action: 'Analyzing Agreement', detail: 'Flagged 3 risky clauses in vendor contract' },
  { action: 'Final Report', detail: 'Best deal: MetalWorks — 23% below benchmark' },
];

export default function AIShowcase() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="orb orb-purple w-[600px] h-[600px] top-1/2 -translate-y-1/2 -right-60 opacity-10" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="tag-pill inline-flex mb-6">
              <Bot className="w-3.5 h-3.5" />
              <span>AI Procurement Agent</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-6 tracking-tight leading-tight">
              Your procurement
              <br />
              <span className="gradient-text-brand">runs on autopilot</span>
            </h2>
            <p className="text-lg text-midnight-300 mb-8 leading-relaxed">
              Delvion&apos;s AI Agent doesn&apos;t just assist — it executes. From creating 
              RFQs to negotiating the best price, the agent handles end-to-end 
              procurement autonomously while keeping you in control.
            </p>

            <div className="space-y-4 mb-8">
              {[
                'End-to-end RFQ automation',
                'Transparent decision-making with score explanations',
                'Auto-negotiation and revision handling',
                'Agreement analysis and risk flagging',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-brand-400 mt-0.5 flex-shrink-0" />
                  <span className="text-midnight-200">{item}</span>
                </div>
              ))}
            </div>

            <a
              href="/contact"
              className="group inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-brand-600 to-midnight-600 text-white font-semibold rounded-xl hover:from-brand-500 hover:to-midnight-500 transition-all duration-300 btn-glow"
            >
              See AI Agent in Action
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

          {/* Right — Agent terminal */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-card rounded-2xl overflow-hidden">
              {/* Terminal header */}
              <div className="flex items-center gap-3 px-5 py-3 border-b border-surface-border">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <span className="text-xs font-mono text-midnight-400">delvion-ai-agent</span>
                <div className="ml-auto flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs text-emerald-400">Running</span>
                </div>
              </div>

              {/* Agent steps */}
              <div className="p-5 space-y-1 font-mono text-sm">
                {agentCapabilities.map((cap, i) => (
                  <motion.div
                    key={cap.action}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.12 }}
                    className="flex items-start gap-3 py-2 px-3 rounded-lg hover:bg-surface-elevated/50 transition-colors"
                  >
                    <span className="text-emerald-400 mt-0.5">✓</span>
                    <div>
                      <span className="text-brand-300 font-semibold">{cap.action}</span>
                      <p className="text-midnight-400 text-xs mt-0.5">{cap.detail}</p>
                    </div>
                  </motion.div>
                ))}

                {/* Blinking cursor */}
                <div className="flex items-center gap-2 pt-3 px-3">
                  <span className="text-brand-400">▶</span>
                  <span className="text-midnight-400">Agent ready for next task</span>
                  <span className="w-2 h-4 bg-brand-400 animate-pulse" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
