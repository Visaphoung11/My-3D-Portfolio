import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToProjects = () => {
    const element = document.querySelector('#projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16">
      <div className="max-w-7xl mx-auto w-full">
        {/* Changed to Grid: Text Left, Image Right */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Column: Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left order-2 lg:order-1"
          >
            {/* Welcome Badge */}
            <motion.div
              className="inline-flex items-center px-4 py-2 rounded-full glass mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <span className="text-2xl mr-2">👋</span>
              <span className="text-sm font-medium dark:text-white text-gray-800">
                Welcome to my futuristic portfolio
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent animate-gradient"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Visal Phoung
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className="text-xl sm:text-2xl lg:text-3xl mb-4 dark:text-gray-300 text-gray-600"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <span className="bg-gradient-to-r from-neon-purple to-neon-pink bg-clip-text text-transparent font-semibold">
                Full Stack Developer
              </span>{" "}
              & Financier
            </motion.p>

            {/* Description */}
            <motion.p
              className="text-lg sm:text-xl mb-8 dark:text-gray-400 text-gray-600 leading-relaxed max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              Full Stack Developer and Finance university student dedicated to building secure, scalable financial infrastructure. I bridge the gap between complex banking logic and high-performance web architecture, with a focus on API-first design and real-time data processing. My background in finance allows me to engineer solutions that aren't just technically sound, but regulatory-aware and business-driven.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap gap-4 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
            >
              <motion.button
                onClick={scrollToProjects}
                className="px-8 py-4 bg-gradient-to-r from-neon-purple to-neon-pink rounded-full text-white font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 30px rgba(139, 92, 246, 0.5)",
                }}
                whileTap={{ scale: 0.95 }}
              >
                🚀 View My Work
              </motion.button>

              <motion.a
                href="/images/CV_Phoung_Visal_Full_Stack_Developer.pdf"
                download="CV_Phoung_Visal_Full_Stack_Developer.pdf"
                className="px-8 py-4 glass rounded-full dark:text-white text-gray-800 font-semibold text-lg hover:bg-white/20 transition-all duration-300 flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Download Visal Phoung CV"
              >
                💬 Download CV
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex space-x-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.8 }}
            >
              {[
                { icon: Github, href: "#", label: "GitHub" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
                { icon: Mail, href: "#contact", label: "Email" },
              ].map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  className="p-3 glass rounded-full dark:text-white text-gray-700 hover:bg-white/20 transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <social.icon size={24} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column: Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center lg:justify-end order-1 lg:order-2"
          >
            <motion.div
              className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[500px] lg:h-[500px]"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {/* Outer Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink rounded-3xl blur-2xl opacity-20 animate-pulse-glow"></div>

              {/* Image Container */}
              <div className="relative w-full h-full glass rounded-3xl p-4 border border-white/10">
                <img
                  src="/images/photo_2025-09-17_10-50-50.jpg"
                  alt="Visal Phoung"
                  className="w-full h-full rounded-2xl object-cover shadow-2xl"
                />
              </div>
            </motion.div>
          </motion.div>

        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="flex flex-col items-center mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <p className="text-sm dark:text-gray-400 text-gray-600 mb-2">
            Scroll to explore
          </p>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ArrowDown className="dark:text-gray-400 text-gray-600" size={24} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;