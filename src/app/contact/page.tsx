'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send, CheckCircle2, Sparkles, Clock, MessageCircle } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    type: 'demo',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to your API
    console.log('Form submitted:', formData);
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <main>
      <Navbar />

      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="orb orb-blue w-[500px] h-[500px] -top-40 -right-40" />
        <div className="orb orb-purple w-[300px] h-[300px] bottom-40 -left-20" />
        <div className="absolute inset-0 grid-pattern" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <div className="tag-pill inline-flex mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Get in Touch</span>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl font-extrabold text-white mb-6 tracking-tight">
              Let&apos;s talk about
              <br />
              <span className="gradient-text">your procurement</span>
            </h1>
            <p className="text-lg text-midnight-300 max-w-xl mx-auto">
              Whether you want a demo, have questions, or are ready to get started — 
              our team is here to help.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-10">
            {/* Contact info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2 space-y-6"
            >
              {[
                {
                  icon: Mail,
                  label: 'Email Us',
                  value: 'hello@delvion.ai',
                  href: 'mailto:hello@delvion.ai',
                  desc: 'For general inquiries and partnerships',
                },
                {
                  icon: Phone,
                  label: 'Call Us',
                  value: '+91 99999 99999',
                  href: 'tel:+919999999999',
                  desc: 'Mon - Fri, 9am to 6pm IST',
                },
                {
                  icon: MapPin,
                  label: 'Visit Us',
                  value: 'Hyderabad, Telangana, India',
                  href: '#',
                  desc: 'Our headquarters',
                },
              ].map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="glass-card glass-card-hover p-6 rounded-2xl flex items-start gap-4 block"
                >
                  <div className="w-11 h-11 rounded-xl bg-brand-600/10 border border-brand-500/20 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-brand-400" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-white text-sm">{item.label}</div>
                    <div className="text-brand-300 text-sm mt-0.5">{item.value}</div>
                    <div className="text-midnight-400 text-xs mt-1">{item.desc}</div>
                  </div>
                </motion.a>
              ))}

              {/* Quick info cards */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="glass-card p-5 rounded-xl text-center">
                  <Clock className="w-5 h-5 text-brand-400 mx-auto mb-2" />
                  <div className="text-xs text-midnight-400">Response Time</div>
                  <div className="font-display font-bold text-white text-sm mt-1">&lt; 24 hours</div>
                </div>
                <div className="glass-card p-5 rounded-xl text-center">
                  <MessageCircle className="w-5 h-5 text-emerald-400 mx-auto mb-2" />
                  <div className="text-xs text-midnight-400">Demo Duration</div>
                  <div className="font-display font-bold text-white text-sm mt-1">30 minutes</div>
                </div>
              </div>
            </motion.div>

            {/* Contact form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-3"
            >
              <div className="glass-card p-8 lg:p-10 rounded-2xl">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white mb-3">
                      Message Sent!
                    </h3>
                    <p className="text-midnight-300 mb-6">
                      Thanks for reaching out. Our team will get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', company: '', phone: '', type: 'demo', message: '' }); }}
                      className="text-brand-400 hover:text-brand-300 text-sm font-medium"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-midnight-300 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          className="w-full px-4 py-3 rounded-xl bg-surface-elevated border border-surface-border text-white placeholder-midnight-500 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/30 transition-all text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-midnight-300 mb-2">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@company.com"
                          className="w-full px-4 py-3 rounded-xl bg-surface-elevated border border-surface-border text-white placeholder-midnight-500 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/30 transition-all text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-midnight-300 mb-2">
                          Company
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Acme Corp"
                          className="w-full px-4 py-3 rounded-xl bg-surface-elevated border border-surface-border text-white placeholder-midnight-500 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/30 transition-all text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-midnight-300 mb-2">
                          Phone
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 99999 99999"
                          className="w-full px-4 py-3 rounded-xl bg-surface-elevated border border-surface-border text-white placeholder-midnight-500 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/30 transition-all text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-midnight-300 mb-2">
                        I&apos;m interested in *
                      </label>
                      <select
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-surface-elevated border border-surface-border text-white focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/30 transition-all text-sm appearance-none"
                      >
                        <option value="demo">Product Demo</option>
                        <option value="trial">Free Trial</option>
                        <option value="enterprise">Enterprise Plan</option>
                        <option value="partnership">Partnership</option>
                        <option value="investor">Investment Inquiry</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-midnight-300 mb-2">
                        Message
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Tell us about your procurement challenges..."
                        className="w-full px-4 py-3 rounded-xl bg-surface-elevated border border-surface-border text-white placeholder-midnight-500 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/30 transition-all text-sm resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="group w-full flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-brand-600 to-brand-500 text-white font-semibold rounded-xl hover:from-brand-500 hover:to-brand-400 transition-all duration-300 btn-glow"
                    >
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>

                    <p className="text-xs text-midnight-500 text-center">
                      By submitting, you agree to our Privacy Policy. We&apos;ll never share your data.
                    </p>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
