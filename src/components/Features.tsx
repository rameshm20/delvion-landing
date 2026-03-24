'use client';

import { motion } from 'framer-motion';
import {
  FileText,
  Users,
  Brain,
  BarChart3,
  Bot,
  Shield,
  LayoutDashboard,
  MessageCircle,
} from 'lucide-react';

const features = [
  {
    icon: FileText,
    title: 'Smart RFQ Management',
    description: 'Create, revise, and split RFQs effortlessly. Our intelligent system handles the complete lifecycle from draft to closure.',
    color: 'from-brand-500 to-brand-600',
    borderColor: 'border-brand-500/20',
    bgColor: 'bg-brand-500/5',
  },
  {
    icon: Users,
    title: 'Vendor Onboarding & Scoring',
    description: 'Onboard vendors with ease and let AI score them based on performance, reliability, quality, and competitive pricing.',
    color: 'from-emerald-400 to-emerald-500',
    borderColor: 'border-emerald-500/20',
    bgColor: 'bg-emerald-500/5',
  },
  {
    icon: Brain,
    title: 'AI Bid Analysis',
    description: 'Detailed scorecards with transparent reasoning. Understand why a vendor wins — every score explained in depth for informed decisions.',
    color: 'from-midnight-400 to-midnight-500',
    borderColor: 'border-midnight-400/20',
    bgColor: 'bg-midnight-400/5',
  },
  {
    icon: BarChart3,
    title: 'Intelligent Vendor Matching',
    description: 'AI finds the right vendors based on experience, score history, specialization, and past performance across similar RFQs.',
    color: 'from-brand-400 to-midnight-500',
    borderColor: 'border-brand-400/20',
    bgColor: 'bg-brand-400/5',
  },
  {
    icon: Bot,
    title: 'Autonomous AI Agent',
    description: 'Let our AI agent handle the entire RFQ process — from creation, vendor selection, revisions, splitting to finding the best price.',
    color: 'from-purple-400 to-purple-600',
    borderColor: 'border-purple-400/20',
    bgColor: 'bg-purple-400/5',
  },
  {
    icon: Shield,
    title: 'Agreement & Clause Analysis',
    description: 'AI-powered contract intelligence. Analyze agreements, explain complex clauses, and ensure better deal terms with vendors.',
    color: 'from-amber-400 to-amber-500',
    borderColor: 'border-amber-400/20',
    bgColor: 'bg-amber-400/5',
  },
  {
    icon: LayoutDashboard,
    title: 'Real-Time Dashboard',
    description: 'A single pane of glass for your entire procurement. Track RFQs, vendor performance, savings, and AI-driven insights at a glance.',
    color: 'from-cyan-400 to-cyan-500',
    borderColor: 'border-cyan-400/20',
    bgColor: 'bg-cyan-400/5',
  },
  {
    icon: MessageCircle,
    title: 'AI Procurement Chatbot',
    description: 'Get instant answers about your RFQ process, vendor statuses, bid comparisons, and procurement policies through natural conversation.',
    color: 'from-rose-400 to-rose-500',
    borderColor: 'border-rose-400/20',
    bgColor: 'bg-rose-400/5',
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-32 overflow-hidden">
      {/* Background orbs */}
      <div className="orb orb-blue w-[400px] h-[400px] top-20 -right-20 opacity-10" />
      <div className="orb orb-purple w-[300px] h-[300px] bottom-40 -left-20 opacity-10" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="tag-pill inline-flex mb-6">
            <Brain className="w-3.5 h-3.5" />
            <span>Platform Capabilities</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Everything you need to
            <br />
            <span className="gradient-text">transform procurement</span>
          </h2>
          <p className="text-lg text-midnight-300 max-w-2xl mx-auto">
            A comprehensive AI-native platform that handles every step of your 
            procurement workflow — from vendor discovery to deal closure.
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className={`glass-card glass-card-hover p-6 rounded-2xl group ${feature.bgColor}`}
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-display text-lg font-bold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-sm text-midnight-300 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
