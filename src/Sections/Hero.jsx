import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const Hero = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const members = [
    "/Profiles/profile1.jpg",
    "/Profiles/profile2.jpg",
    "/Profiles/profile3.jpg",
    "/Profiles/profile4.jpg"
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  };

  const fadeInLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 1.1 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1.2,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  };

  return (
    <div className="relative h-screen w-full overflow-hidden" id="home">
      {/* Background Image with zoom animation */}
      <motion.img
        src="/Hero.jpg"
        alt="Join us"
        className="absolute inset-0 w-full h-full object-cover z-0"
        variants={imageVariants}
        initial="hidden"
        animate="visible"
      />

      {/* Dark Overlay */}
      <motion.div
        className="absolute inset-0 bg-black/50 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      />

      {/* Content Container */}
      <div className="relative z-20 h-full flex flex-col justify-between p-6 sm:p-8 md:p-12 lg:p-16">
        
        {/* Mobile & Tablet Layout */}
        <div className="lg:hidden flex flex-col justify-between h-full py-8">
          {/* Top Section - Tagline */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="pt-12 sm:pt-16"
          >
            <motion.p 
              className="text-white text-sm sm:text-base md:text-lg leading-relaxed max-w-lg"
              variants={fadeInLeft}
            >
              Unlock your full potential with expert-guided workouts,
              personalized training, and a community that pushes you forward.
            </motion.p>
          </motion.div>

          {/* Middle Section - Main Heading */}
          <motion.div
            className="flex-1 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 1,
              delay: 0.2,
              ease: [0.6, -0.05, 0.01, 0.99],
            }}
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl text-white leading-none text-center">
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.4,
                  ease: [0.6, -0.05, 0.01, 0.99],
                }}
              >
                Train Every
              </motion.span>
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.6,
                  ease: [0.6, -0.05, 0.01, 0.99],
                }}
              >
                Day
              </motion.span>
            </h1>
          </motion.div>

          {/* Bottom Section */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {/* Member Avatars */}
            <motion.div className="flex items-center gap-3" variants={scaleIn}>
              <div className="flex -space-x-3">
                {members.map((img, i) => (
                  <motion.div
                    key={i}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-300 border-2 border-white overflow-hidden"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: 0.5 + i * 0.1,
                      duration: 0.4,
                      ease: [0.6, -0.05, 0.01, 0.99],
                    }}
                  >
                    <img
                      src={img}
                      alt="Member"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Membership Info */}
            <motion.div variants={fadeInUp}>
              <p className="text-yellow-400 text-lg sm:text-xl font-semibold">
                12k + Membership
              </p>
              <p className="text-white text-xs sm:text-sm">Enjoy Our Programs</p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-3 sm:gap-4"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 1,
                ease: [0.6, -0.05, 0.01, 0.99],
              }}
            >
              <motion.button
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-full flex items-center justify-center gap-2 transition-colors text-sm sm:text-base"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Enroll Now
                <ArrowUpRight className="w-6 h-6 sm:w-8 sm:h-8 bg-black text-white rounded-full p-1" />
              </motion.button>
              <motion.button
                className="bg-transparent hover:bg-white/10 text-white font-semibold px-6 sm:px-8 py-3 sm:py-4 border-b-2 border-white flex items-center justify-center gap-2 transition-colors text-sm sm:text-base"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Visit Now
                <ArrowUpRight className="w-5 h-5" />
              </motion.button>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
              className="flex items-center gap-2 text-white text-xs sm:text-sm"
              variants={fadeInUp}
            >
              <motion.span
                className="w-8 h-px bg-white"
                initial={{ width: 0 }}
                animate={{ width: 32 }}
                transition={{ delay: 1.2, duration: 0.6 }}
              />
              <span>Scroll</span>
            </motion.div>
          </motion.div>
        </div>

        {/* Desktop Layout (lg and above) */}
        <div className="hidden lg:flex flex-col justify-between h-screen">
          {/* Left Side Content */}
          <motion.div
            className="flex flex-col justify-end gap-8 h-full max-w-md"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Tagline */}
            <motion.div className="pt-20" variants={fadeInLeft}>
              <p className="text-white text-base xl:text-xl leading-relaxed">
                Unlock your full potential with expert-guided workouts,
                personalized training, and a community that pushes you forward.
              </p>
            </motion.div>

            {/* Bottom Left Section */}
            <div className="space-y-6">
              {/* Member Avatars */}
              <motion.div className="flex items-center gap-3" variants={scaleIn}>
                <div className="flex -space-x-3">
                  {members.map((img, i) => (
                    <motion.div
                      key={i}
                      className="w-12 h-12 rounded-full bg-gray-300 border-2 border-white overflow-hidden"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        delay: 0.5 + i * 0.1,
                        duration: 0.4,
                        ease: [0.6, -0.05, 0.01, 0.99],
                      }}
                    >
                      <img
                        src={img}
                        alt="Member"
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Membership Info */}
              <motion.div variants={fadeInUp}>
                <p className="text-yellow-400 text-xl font-semibold">
                  12k + Membership
                </p>
                <p className="text-white text-sm">Enjoy Our Programs</p>
              </motion.div>

              {/* Scroll Indicator */}
              <motion.div
                className="flex items-center gap-2 text-white text-sm"
                variants={fadeInUp}
              >
                <motion.span
                  className="w-8 h-px bg-white"
                  initial={{ width: 0 }}
                  animate={{ width: 32 }}
                  transition={{ delay: 1.2, duration: 0.6 }}
                />
                <span>Scroll</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Side - Main Heading */}
          <motion.div
            className="absolute right-12 xl:right-16 bottom-32 xl:bottom-10"
            initial={{ opacity: 0, x: 60, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{
              duration: 1,
              delay: 0.2,
              ease: [0.6, -0.05, 0.01, 0.99],
            }}
          >
            <h1 className="text-7xl xl:text-8xl 2xl:text-9xl text-white leading-none text-left">
              <motion.span
                className="inline-block"
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.4,
                  ease: [0.6, -0.05, 0.01, 0.99],
                }}
              >
                Train Every
              </motion.span>
              <br />
              <motion.span
                className="inline-block"
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.6,
                  ease: [0.6, -0.05, 0.01, 0.99],
                }}
              >
                Day
              </motion.span>
            </h1>

            {/* Bottom Right - CTA Buttons */}
            <motion.div
              className="absolute right-10 xl:right-10 bottom-2 flex gap-4"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 1,
                ease: [0.6, -0.05, 0.01, 0.99],
              }}
            >
              <motion.button
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-8 py-4 rounded-full flex items-center gap-2 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Enroll Now
                <ArrowUpRight className="w-8 h-8 bg-black text-white rounded-full p-1" />
              </motion.button>
              <motion.button
                className="bg-transparent hover:bg-white/10 text-white font-semibold px-8 py-4 border-b-2 border-white flex items-center gap-2 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Visit Now
                <ArrowUpRight className="w-5 h-5" />
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;