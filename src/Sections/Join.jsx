import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function Join() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { 
    once: true, 
    amount: 0.3 
  });

  return (
    <motion.div 
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden mt-20"
      initial={{ y: 100, opacity: 0 }}
      animate={isInView ? { y: 0, opacity: 1 } : { y: 100, opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      id='join'
    >
      {/* Background Image */}
      <div className="absolute">
        <img
          src="Hero-join-us.jpg"
          alt="Gym workout"
          className="w-full h-full object-cover"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center">
        {/* Main Heading */}
        <motion.h1
          className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light text-white mb-6 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Real Stories. Real People.
          <br />
          Real Transformations.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-lg md:text-xl lg:text-2xl text-gray-300 max-w-3xl mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Join a community that supports your goals with
          <br />
          expert coaching, flexible programs, and real results.
        </motion.p>

        {/* CTA Button */}
        <motion.button
          className="group relative bg-yellow-400 hover:bg-yellow-300 text-black font-bold text-lg md:text-xl px-12 py-5 rounded-full transition-all duration-300 flex items-center gap-3 shadow-2xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Join Today
          <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center group-hover:rotate-0 rotate-45 transition-transform duration-300">
            <ArrowUpRight className="text-yellow-400" size={20} strokeWidth={3} />
          </div>
        </motion.button>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
    </motion.div>
  );
}