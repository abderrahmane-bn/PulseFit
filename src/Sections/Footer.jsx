import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log('Subscribed with email:', email);
    setEmail('');
  };

  return (
    <footer className="bg-black text-white border-t border-zinc-800">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left Section - Copyright & Social */}
          <div>
            <motion.p
              className="text-sm mb-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              © 2025 PulseFit.
            </motion.p>
            <motion.p
              className="text-sm text-gray-400 mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              All rights reserved.
            </motion.p>

            {/* Social Links */}
            <motion.div
              className="space-y-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <a
                href="#instagram"
                className="flex items-center gap-2 text-gray-300 hover:text-yellow-400 transition-colors duration-300 group w-fit"
              >
                <span>Instagram</span>
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform duration-300"
                />
              </a>
              <a
                href="#facebook"
                className="flex items-center gap-2 text-gray-300 hover:text-yellow-400 transition-colors duration-300 group w-fit"
              >
                <span>Facebook</span>
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform duration-300"
                />
              </a>
              <a
                href="#youtube"
                className="flex items-center gap-2 text-gray-300 hover:text-yellow-400 transition-colors duration-300 group w-fit"
              >
                <span>YouTube</span>
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform duration-300"
                />
              </a>
            </motion.div>
          </div>

          {/* Right Section - Newsletter */}
          <div className="md:text-right">
            <motion.h3
              className="text-2xl md:text-3xl font-bold mb-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Stay Updated
            </motion.h3>
            <motion.p
              className="text-gray-400 text-sm mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Subscribe to get tips, offers, and
              <br />
              event info straight to your inbox.
            </motion.p>

            {/* Email Subscription Form */}
            <motion.form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-3 md:justify-end"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <input
                type="email"
                placeholder="Email input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-zinc-900 border border-zinc-800 text-white px-6 py-3 rounded-full focus:outline-none focus:border-yellow-400 transition-colors duration-300 flex-1 sm:max-w-xs placeholder:text-gray-500"
                required
              />
              <button
                type="submit"
                className="group bg-yellow-400 hover:bg-yellow-300 text-black font-semibold px-8 py-3 rounded-full transition-all duration-300 flex items-center justify-center gap-2"
              >
                Subscribe
                <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                  <ArrowUpRight className="text-yellow-400" size={14} strokeWidth={3} />
                </div>
              </button>
            </motion.form>
          </div>
        </div>
      </div>

      {/* Bottom Bar - Logo & Nav */}
      <div className="border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Logo */}
            <motion.h2
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-yellow-400"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              PulseFit
            </motion.h2>

            {/* Navigation Links */}
            <motion.nav
              className="flex flex-wrap justify-center gap-8"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <a
                href="#home"
                className="text-gray-300 hover:text-yellow-400 transition-colors duration-300"
              >
                Home
              </a>
              <a
                href="#programs"
                className="text-gray-300 hover:text-yellow-400 transition-colors duration-300"
              >
                Programs
              </a>
              <a
                href="#membership"
                className="text-gray-300 hover:text-yellow-400 transition-colors duration-300"
              >
                Membership Plans
              </a>
              <a
                href="#training"
                className="text-gray-300 hover:text-yellow-400 transition-colors duration-300"
              >
                Personal Training
              </a>
            </motion.nav>
          </div>
        </div>
      </div>
    </footer>
  );
}