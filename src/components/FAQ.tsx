'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'What is Delvion.ai and how does it help my procurement team?',
    a: 'Delvion.ai is an AI-powered procurement platform that automates the entire RFQ lifecycle. From creating requests for quotation, scoring and selecting vendors, running revision rounds, to analyzing agreements — our AI agent handles it all while giving your team full visibility and control.',
  },
  {
    q: 'How does the AI vendor scoring work?',
    a: 'Our AI analyzes vendors across multiple dimensions including past performance, delivery reliability, pricing competitiveness, quality scores, and domain expertise. Each vendor gets a transparent scorecard with detailed explanations for every rating, so you understand exactly why a vendor is recommended.',
  },
  {
    q: 'Can the AI agent really handle the entire RFQ process?',
    a: 'Yes. The AI agent can create RFQs, add items and specifications, identify and invite suitable vendors, manage bidding rounds, run auto-revisions, split RFQs for optimal pricing, and generate comprehensive analysis reports. You maintain full control and can intervene at any step.',
  },
  {
    q: 'Is my procurement data secure?',
    a: 'Absolutely. Delvion.ai uses enterprise-grade encryption, SOC 2 compliant infrastructure, and role-based access controls. Your data is isolated per tenant, and we never share vendor or pricing data between organizations.',
  },
  {
    q: 'How does agreement analysis work?',
    a: 'Our AI reads vendor contracts and agreements, identifies key clauses, flags potential risks, explains complex legal terms in plain language, and suggests areas for negotiation. This helps your team negotiate better deals without needing legal expertise for every contract review.',
  },
  {
    q: 'Can I integrate Delvion with my existing ERP or procurement systems?',
    a: 'Yes. Delvion.ai offers REST APIs and pre-built connectors for popular ERP systems like SAP, Oracle, and Microsoft Dynamics. Our Enterprise plan includes custom integration support for any system your team uses.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative py-32">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-6 tracking-tight">
            Frequently asked
            <br />
            <span className="gradient-text">questions</span>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass-card rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="font-display font-semibold text-white text-sm pr-4">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-midnight-400 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-5 pb-5">
                      <p className="text-sm text-midnight-300 leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
