'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Check, Sparkles, ArrowRight } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: 'Free',
    period: 'forever',
    description: 'Perfect for small teams exploring AI procurement.',
    features: [
      'Up to 10 RFQs per month',
      '5 vendor profiles',
      'Basic AI scoring',
      'Email support',
      'Standard dashboard',
    ],
    cta: 'Get Started',
    highlighted: false,
  },
  {
    name: 'Professional',
    price: '$99',
    period: '/user/month',
    description: 'For growing teams that need powerful procurement AI.',
    features: [
      'Unlimited RFQs',
      'Unlimited vendors',
      'Advanced AI Agent',
      'Auto-revision & splitting',
      'Agreement analysis',
      'AI chatbot',
      'Priority support',
      'Custom dashboard',
    ],
    cta: 'Start Free Trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'tailored pricing',
    description: 'Full platform for large-scale procurement operations.',
    features: [
      'Everything in Professional',
      'Custom AI model training',
      'SSO & SAML',
      'Dedicated success manager',
      'API access',
      'On-premise option',
      'SLA guarantee',
      'Custom integrations',
    ],
    cta: 'Contact Sales',
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="orb orb-blue w-[400px] h-[400px] top-0 right-0 opacity-8" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="tag-pill inline-flex mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Simple Pricing</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Plans that scale
            <br />
            <span className="gradient-text">with your ambition</span>
          </h2>
          <p className="text-lg text-midnight-300 max-w-xl mx-auto">
            Start free. Upgrade when you&apos;re ready. No hidden fees, no surprises.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-2xl p-8 ${
                plan.highlighted
                  ? 'glass-card animated-border bg-brand-500/[0.03]'
                  : 'glass-card glass-card-hover'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-brand-500 to-midnight-500 text-xs font-semibold text-white">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-display text-xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-sm text-midnight-400">{plan.description}</p>
              </div>

              <div className="mb-8">
                <span className="font-display text-5xl font-extrabold text-white">{plan.price}</span>
                <span className="text-midnight-400 text-sm ml-2">{plan.period}</span>
              </div>

              <Link
                href="/contact"
                className={`group flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 mb-8 ${
                  plan.highlighted
                    ? 'bg-gradient-to-r from-brand-600 to-brand-500 text-white hover:from-brand-500 hover:to-brand-400 btn-glow'
                    : 'bg-surface-elevated border border-surface-border text-midnight-200 hover:text-white hover:border-brand-500/30'
                }`}
              >
                {plan.cta}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <div className="space-y-3">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-midnight-300">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
