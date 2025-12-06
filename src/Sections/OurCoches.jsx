import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight, Award, Users } from "lucide-react";

const cards = [
  {
    id: 1,
    image: "/Kalani-2.jpeg",
    title: "Kalani",
    age: 22,
    gender: "Male",
    specialty: "Strength & Conditioning",
    experience: "5 years",
    description: "Specialized in powerlifting and athletic performance with a passion for helping clients reach their peak potential.",
  },
  {
    id: 2,
    image: "/jason.jpeg",
    title: "Jason",
    age: 24,
    gender: "Male",
    specialty: "CrossFit & HIIT",
    experience: "6 years",
    description: "Expert in high-intensity training and functional fitness, dedicated to pushing boundaries and achieving results.",
  },
  {
    id: 3,
    image: "/keiani.jpeg",
    title: "Keiani",
    age: 21,
    gender: "Female",
    specialty: "Yoga & Flexibility",
    experience: "4 years",
    description: "Combines mindfulness with movement to create balanced training programs focused on mobility and strength.",
  },
  {
    id: 4,
    image: "/patty-steve.jpeg",
    title: "Patty & Steve",
    age: 28,
    gender: "Male",
    specialty: "Bodybuilding",
    experience: "8 years",
    description: "Competitive bodybuilders with expertise in muscle building and nutrition planning for optimal physique development.",
  },
  {
    id: 5,
    image: "/Sara.jpeg",
    title: "Sara Safari",
    age: 24,
    gender: "Female",
    specialty: "Personal Training",
    experience: "5 years",
    description: "Holistic approach to fitness combining cardio, strength training, and nutrition for total body transformation.",
  },
  {
    id: 6,
    image: "/imane.jpeg",
    title: "Imane",
    age: 23,
    gender: "Female",
    specialty: "Pilates & Core",
    experience: "4 years",
    description: "Focuses on core stability and postural alignment to build a strong foundation for all fitness activities.",
  },
];

export default function OurCoaches() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef(null);
  const headerRef = useRef(null);

  // Scroll animations
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const arrowsOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const cardsY = useTransform(scrollYProgress, [0, 0.5], [100, 0]);
  const headerY = useTransform(scrollYProgress, [0, 0.4], [60, 0]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % cards.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  };

  return (
    <div className="min-h-screen bg-black text-white" id="coaches" ref={containerRef}>
      {/* Navigation */}
      <nav className="p-6 md:p-8 relative z-10">
        <motion.button
          className="flex items-center gap-2 text-sm group"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
          whileHover={{ x: 5 }}
        >
          <span className="w-2 h-2 bg-yellow-400 rounded-full group-hover:scale-125 transition-transform"></span>
          About Our Gym
        </motion.button>
      </nav>

      {/* Header Section */}
      <motion.div
        className="max-w-7xl mx-auto mb-16 px-4"
        ref={headerRef}
        style={{ y: headerY, opacity: headerOpacity }}
      >
        <motion.div
          className="flex items-center gap-2 text-sm mb-6 justify-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            className="w-12 h-[2px] bg-yellow-400"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            style={{ originX: 0 }}
          ></motion.span>
          <span className="text-yellow-400 tracking-wider uppercase">Meet The Team</span>
          <motion.span
            className="w-12 h-[2px] bg-yellow-400"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            style={{ originX: 1 }}
          ></motion.span>
        </motion.div>

        <motion.h1
          className="text-5xl md:text-6xl lg:text-7xl font-bold text-center mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Our Expert <motion.span
            className="text-yellow-400 inline-block"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Coaches
          </motion.span>
        </motion.h1>

        <motion.p
          className="text-gray-400 text-center max-w-2xl mx-auto text-lg"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Train with certified professionals dedicated to your success
        </motion.p>
      </motion.div>

      {/* Cards Section */}
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          style={{ y: cardsY }}
        >
          {/* Navigation Arrows */}
          <motion.button
            onClick={handlePrevious}
            className="absolute -left-6 md:-left-20 top-1/2 -translate-y-1/2 z-20 bg-yellow-400 hover:bg-yellow-500 text-black p-4 rounded-full transition-all duration-300 shadow-2xl hover:scale-110"
            aria-label="Previous coach"
            style={{ opacity: arrowsOpacity }}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronLeft size={28} strokeWidth={3} />
          </motion.button>

          <motion.button
            onClick={handleNext}
            className="absolute -right-6 md:-right-20 top-1/2 -translate-y-1/2 z-20 bg-yellow-400 hover:bg-yellow-500 text-black p-4 rounded-full transition-all duration-300 shadow-2xl hover:scale-110"
            aria-label="Next coach"
            style={{ opacity: arrowsOpacity }}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronRight size={28} strokeWidth={3} />
          </motion.button>

          {/* Cards Container */}
          <motion.div
            className="overflow-hidden rounded-3xl bg-gradient-to-br from-zinc-900 to-black border border-zinc-800"
            initial={{ borderColor: "rgba(39, 39, 42, 0)" }}
            whileInView={{ borderColor: "rgba(39, 39, 42, 1)" }}
            transition={{ duration: 0.8 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ x: 300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -300, opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="flex flex-col md:flex-row">
                  {/* Image Section */}
                  <motion.div
                    className="md:w-5/12 h-96 md:h-[600px] overflow-hidden relative group"
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.8 }}
                  >
                    <motion.img
                      src={cards[currentIndex].image}
                      alt={cards[currentIndex].title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.6 }}
                    />
                    {/* Gradient Overlay */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                      initial={{ opacity: 0.6 }}
                      whileHover={{ opacity: 0.4 }}
                      transition={{ duration: 0.3 }}
                    ></motion.div>

                    {/* Specialty Badge */}
                    <motion.div
                      className="absolute top-6 left-6 bg-yellow-400 text-black px-4 py-2 rounded-full font-semibold text-sm"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                      whileHover={{ scale: 1.1, x: 5 }}
                    >
                      {cards[currentIndex].specialty}
                    </motion.div>
                  </motion.div>

                  {/* Description Section */}
                  <motion.div
                    className="md:w-7/12 p-8 md:p-12 lg:p-16 flex flex-col justify-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    <motion.h2
                      className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                    >
                      {cards[currentIndex].title}
                    </motion.h2>

                    {/* Info Grid */}
                    <motion.div
                      className="flex flex-wrap gap-6 mb-6"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.4 }}
                    >
                      <motion.div
                        className="flex items-center gap-2"
                        whileHover={{ x: 5 }}
                      >
                        <motion.div
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <Users className="text-yellow-400" size={20} />
                        </motion.div>
                        <span className="text-gray-300">{cards[currentIndex].age} years old</span>
                      </motion.div>
                      <motion.div
                        className="flex items-center gap-2"
                        whileHover={{ x: 5 }}
                      >
                        <motion.div
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity, delay: 0.1 }}
                        >
                          <Award className="text-yellow-400" size={20} />
                        </motion.div>
                        <span className="text-gray-300">{cards[currentIndex].experience} experience</span>
                      </motion.div>
                    </motion.div>

                    <motion.p
                      className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.5 }}
                    >
                      {cards[currentIndex].description}
                    </motion.p>

                    {/* Progress Indicators */}
                    <motion.div
                      className="flex gap-3 mt-10"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.6 }}
                    >
                      {cards.map((_, idx) => (
                        <motion.button
                          key={idx}
                          onClick={() => setCurrentIndex(idx)}
                          className="relative h-1 flex-1 bg-zinc-700 rounded-full overflow-hidden hover:bg-zinc-600 transition-colors"
                          aria-label={`Go to coach ${idx + 1}`}
                          whileHover={{ height: 6 }}
                        >
                          {idx === currentIndex && !isPaused && (
                            <motion.div
                              className="absolute inset-0 bg-yellow-400"
                              initial={{ width: "0%" }}
                              animate={{ width: "100%" }}
                              transition={{ duration: 4, ease: "linear" }}
                            />
                          )}
                          {idx === currentIndex && isPaused && (
                            <motion.div className="absolute inset-0 bg-yellow-400" />
                          )}
                          {idx < currentIndex && (
                            <motion.div className="absolute inset-0 bg-yellow-400" />
                          )}
                        </motion.button>
                      ))}
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}