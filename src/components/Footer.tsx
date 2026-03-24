'use client';

import Link from 'next/link';
import { Zap, Mail, MapPin, Phone, Linkedin, Twitter, Github } from 'lucide-react';

const footerLinks = {
  Product: [
    { label: 'Features', href: '/features' },
    { label: 'RFQ Management', href: '/features#rfq' },
    { label: 'AI Agent', href: '/features#agent' },
    { label: 'Vendor Scoring', href: '/features#scoring' },
    { label: 'Dashboard', href: '/features#dashboard' },
  ],
  Company: [
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Careers', href: '/contact' },
    { label: 'Blog', href: '#' },
  ],
  Resources: [
    { label: 'Documentation', href: '#' },
    { label: 'API Reference', href: '#' },
    { label: 'Help Center', href: '#' },
    { label: 'Status', href: '#' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
    { label: 'Security', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-surface-border/50 bg-surface-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-midnight-500 flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="font-display text-xl font-bold text-white tracking-tight">
                Delvion<span className="text-brand-400">.ai</span>
              </span>
            </Link>
            <p className="text-sm text-midnight-400 mb-6 leading-relaxed max-w-xs">
              AI-powered supply chain and procurement intelligence platform. 
              Transforming how enterprises manage vendors, RFQs, and sourcing decisions.
            </p>

            {/* Contact info */}
            <div className="space-y-3">
              <a href="mailto:hello@delvion.ai" className="flex items-center gap-2 text-sm text-midnight-400 hover:text-brand-400 transition-colors">
                <Mail className="w-4 h-4" />
                hello@delvion.ai
              </a>
              <div className="flex items-center gap-2 text-sm text-midnight-400">
                <MapPin className="w-4 h-4" />
                Hyderabad, India
              </div>
              <a href="tel:+919999999999" className="flex items-center gap-2 text-sm text-midnight-400 hover:text-brand-400 transition-colors">
                <Phone className="w-4 h-4" />
                +91 99999 99999
              </a>
            </div>

            {/* Social */}
            <div className="flex items-center gap-3 mt-6">
              {[
                { icon: Linkedin, href: '#', label: 'LinkedIn' },
                { icon: Twitter, href: '#', label: 'Twitter' },
                { icon: Github, href: '#', label: 'GitHub' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-surface-elevated border border-surface-border flex items-center justify-center text-midnight-400 hover:text-brand-400 hover:border-brand-500/30 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-display font-bold text-white text-sm mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-midnight-400 hover:text-brand-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-surface-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-midnight-500">
            &copy; {new Date().getFullYear()} Delvion.ai — All rights reserved.
          </p>
          <p className="text-xs text-midnight-500">
            Made with intelligence in India 🇮🇳
          </p>
        </div>
      </div>
    </footer>
  );
}
