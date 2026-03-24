'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CTA from '@/components/CTA';
import { motion } from 'framer-motion';
import {
  FileText, Users, Brain, BarChart3, Bot, Shield, LayoutDashboard,
  MessageCircle, Sparkles, CheckCircle2, ArrowRight, Zap, RefreshCw,
  GitBranch, Search, PieChart, FileSearch, TrendingDown
} from 'lucide-react';
import Link from 'next/link';

const mainFeatures = [
  {
    id: 'rfq',
    icon: FileText,
    badge: 'Core Platform',
    title: 'Intelligent RFQ Management',
    subtitle: 'Create, revise, split, and close — all with AI assistance',
    description: 'The heart of Delvion. Manage the complete RFQ lifecycle with intelligent automation that learns from every interaction.',
    capabilities: [
      { icon: Zap, text: 'Quick RFQ creation with smart templates and AI-suggested items' },
      { icon: RefreshCw, text: 'Multi-round revision management with automatic vendor notifications' },
      { icon: GitBranch, text: 'RFQ splitting for optimal pricing across multiple vendors' },
      { icon: Search, text: 'Comprehensive bid comparison with side-by-side analysis' },
      { icon: PieChart, text: 'Real-time tracking of every RFQ stage and timeline' },
      { icon: TrendingDown, text: 'Historical benchmarking against past RFQ performance' },
    ],
    color: 'brand',
  },
  {
    id: 'scoring',
    icon: Users,
    badge: 'AI Intelligence',
    title: 'Vendor Scoring & Matching',
    subtitle: 'Data-driven vendor selection with transparent AI reasoning',
    description: 'AI analyzes every vendor across dozens of parameters to generate comprehensive scorecards with detailed explanations.',
    capabilities: [
      { icon: BarChart3, text: 'Multi-dimensional scoring: quality, pricing, delivery, reliability' },
      { icon: Brain, text: 'AI-generated explanations for every score and recommendation' },
      { icon: Search, text: 'Smart vendor matching based on RFQ requirements and history' },
      { icon: Users, text: 'Vendor performance trending and comparison dashboards' },
      { icon: Shield, text: 'Risk assessment and compliance verification' },
      { icon: FileSearch, text: 'Experience-based matching for specialized requirements' },
    ],
    color: 'emerald',
  },
  {
    id: 'agent',
    icon: Bot,
    badge: 'Autonomous AI',
    title: 'AI Procurement Agent',
    subtitle: 'End-to-end procurement automation that runs on autopilot',
    description: 'The most advanced feature of Delvion. An autonomous AI agent that handles the complete RFQ process while keeping you in control.',
    capabilities: [
      { icon: Zap, text: 'Autonomous RFQ creation from minimal input or purchase requests' },
      { icon: Users, text: 'Auto vendor selection and invitation based on requirements' },
      { icon: RefreshCw, text: 'Intelligent revision management with negotiation strategies' },
      { icon: GitBranch, text: 'Optimal splitting decisions to maximize cost savings' },
      { icon: TrendingDown, text: 'Price benchmarking and best-deal identification' },
      { icon: CheckCircle2, text: 'Complete audit trail with decision explanations' },
    ],
    color: 'purple',
  },
  {
    id: 'agreement',
    icon: Shield,
    badge: 'Contract AI',
    title: 'Agreement Analysis',
    subtitle: 'AI-powered contract intelligence for better vendor deals',
    description: 'Upload vendor agreements and let AI analyze every clause, identify risks, and suggest negotiation points for better terms.',
    capabilities: [
      { icon: FileSearch, text: 'Automatic clause identification and categorization' },
      { icon: Brain, text: 'Plain-language explanation of complex legal terms' },
      { icon: Shield, text: 'Risk flagging for unfavorable or unusual clauses' },
      { icon: BarChart3, text: 'Comparison against industry-standard terms' },
      { icon: CheckCircle2, text: 'Negotiation suggestions for better deal terms' },
      { icon: Search, text: 'Historical agreement comparison and trending' },
    ],
    color: 'amber',
  },
];

const additionalFeatures = [
  {
    icon: LayoutDashboard,
    title: 'Real-Time Dashboard',
    description: 'Single pane of glass for all procurement activities. Track RFQs, vendor performance, savings, and AI insights.',
  },
  {
    icon: MessageCircle,
    title: 'AI Chatbot',
    description: 'Get instant answers about RFQ status, vendor info, bid comparisons, and process guidance through natural conversation.',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Reports',
    description: 'Comprehensive reporting on procurement spend, savings achieved, vendor performance trends, and process efficiency.',
  },
  {
    icon: Users,
    title: 'Multi-Tenant Architecture',
    description: 'Built for SaaS from day one. Complete data isolation, tenant-level customization, and scalable infrastructure.',
  },
];

export default function FeaturesPage() {
  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="orb orb-blue w-[600px] h-[600px] -top-40 -right-40" />
        <div className="orb orb-purple w-[400px] h-[400px] bottom-0 -left-40" />
        <div className="absolute inset-0 grid-pattern" />

        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="tag-pill inline-flex mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Platform Features</span>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white mb-8 tracking-tight">
              Built for modern
              <br />
              <span className="gradient-text">procurement teams</span>
            </h1>
            <p className="text-xl text-midnight-300 max-w-2xl mx-auto leading-relaxed">
              Every feature is designed to leverage AI for smarter decisions, 
              faster processes, and significant cost savings.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main feature sections */}
      {mainFeatures.map((feature, sectionIndex) => (
        <section key={feature.id} id={feature.id} className="py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className={`grid lg:grid-cols-2 gap-16 items-center ${sectionIndex % 2 !== 0 ? 'lg:direction-rtl' : ''}`}>
              {/* Text side */}
              <motion.div
                initial={{ opacity: 0, x: sectionIndex % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={sectionIndex % 2 !== 0 ? 'lg:order-2' : ''}
              >
                <div className="tag-pill inline-flex mb-4">
                  <feature.icon className="w-3.5 h-3.5" />
                  <span>{feature.badge}</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-4 tracking-tight">
                  {feature.title}
                </h2>
                <p className="text-brand-300 font-medium mb-4">{feature.subtitle}</p>
                <p className="text-midnight-300 mb-8 leading-relaxed">{feature.description}</p>

                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 text-brand-400 hover:text-brand-300 font-semibold transition-colors text-sm"
                >
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>

              {/* Capabilities card */}
              <motion.div
                initial={{ opacity: 0, x: sectionIndex % 2 === 0 ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className={sectionIndex % 2 !== 0 ? 'lg:order-1' : ''}
              >
                <div className="glass-card p-8 rounded-2xl space-y-4">
                  {feature.capabilities.map((cap, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.06 }}
                      className="flex items-start gap-3 p-3 rounded-xl hover:bg-surface-elevated/50 transition-colors"
                    >
                      <div className="w-8 h-8 rounded-lg bg-brand-600/10 border border-brand-500/20 flex items-center justify-center flex-shrink-0">
                        <cap.icon className="w-4 h-4 text-brand-400" />
                      </div>
                      <span className="text-sm text-midnight-200 pt-1">{cap.text}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      {/* Additional features */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl font-extrabold text-white mb-6 tracking-tight">
              And much more
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalFeatures.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-card glass-card-hover p-6 rounded-2xl"
              >
                <f.icon className="w-8 h-8 text-brand-400 mb-4" />
                <h3 className="font-display text-lg font-bold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-midnight-300 leading-relaxed">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </main>
  );
}
