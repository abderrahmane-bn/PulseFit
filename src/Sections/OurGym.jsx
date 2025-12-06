import React, { useState, useRef } from "react";
import {
  Dumbbell,
  Users,
  Calendar,
  TrendingUp,
  Clock,
  Smile,
} from "lucide-react";
import { motion, AnimatePresence, useInView } from "framer-motion";


const HoverEffect = ({ items, className = "" }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const containerRef = useRef(null);
  const containerInView = useInView(containerRef, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  };

  return (
    <motion.div 
      ref={containerRef}
      className={`grid grid-cols-1 md:grid-cols-2 gap-3 ${className}`} 
      id="gym"
      variants={containerVariants}
      initial="hidden"
      animate={containerInView ? "visible" : "hidden"}
    >
      {items.map((item, idx) => (
        <motion.div
          key={idx}
          className="relative group block p-2 h-full w-full"
          variants={itemVariants}
          onMouseEnter={() => setHoveredIndex(idx)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <AnimatePresence>
            {hoveredIndex === idx && (
              <motion.span
                className="absolute inset-0 h-full w-full bg-gray-200/[0.2] block rounded-3xl"
                layoutId="hoverBackground"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: 1,
                  transition: { duration: 0.15 },
                }}
                exit={{
                  opacity: 0,
                  transition: { duration: 0.15, delay: 0.2 },
                }}
              />
            )}
          </AnimatePresence>
          <Card>
            <div className="text-white mb-4 absolute right-0 top-0">{item.icon}</div>
            <CardTitle>{item.title}</CardTitle>
            <CardDescription>{item.description}</CardDescription>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  );
};

const Card = ({ className = "", children }) => {
  return (
    <div
      className={`rounded-2xl h-full w-full p-4 overflow-hidden bg-black border border-gray-800 relative z-20 transition-colors duration-300 ${className}`}
    >
      <div className="relative z-50">
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
};

const CardTitle = ({ className = "", children }) => {
  return (
    <h4
      className={`text-zinc-100 font-bold tracking-wide mt-4 text-lg ${className}`}
    >
      {children}
    </h4>
  );
};

const CardDescription = ({ className = "", children }) => {
  return (
    <p
      className={`mt-4 text-zinc-400 tracking-wide leading-relaxed text-sm ${className}`}
    >
      {children}
    </p>
  );
};

const OurGym = () => {
  const headingRef = useRef(null);
  const imageRef = useRef(null);
  
  const headingInView = useInView(headingRef, { once: true, margin: "-100px" });
  const imageInView = useInView(imageRef, { once: true, margin: "-100px" });

  const features = [
    {
      icon: <Dumbbell className="w-6 h-6" />,
      title: "Certified & Experienced Coaches",
      description: "Guided by experts to train you every single day",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Personalized Programs for Every Level",
      description: "Your goals, your pace, your custom workout plan",
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "Modern Equipment & Clean Facilities",
      description: "Tools that power your achievement in the way you'll love",
    },
    {
      icon: <Smile className="w-6 h-6" />,
      title: "Supportive & Friendly Community",
      description: "Encouragement and connection that keeps you motivated",
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Flexible Training Times",
      description: "Morning or evening — fitness fits your schedule",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Real Progress, Real Results",
      description: "Every set you own, and the step closer to your goals",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Navigation */}
      <nav className="p-6 md:p-8 relative z-10">
        <motion.button
          className="flex items-center gap-2 text-sm group"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          whileHover={{ x: 5 }}
        >
          <span className="w-2 h-2 bg-yellow-400 rounded-full group-hover:scale-125 transition-transform"></span>
          About Our Gym
        </motion.button>
      </nav>

      <motion.h1
        ref={headingRef}
        className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight my-12 text-center text-wrap max-w-5xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={headingInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        Turn Your Workout Into a Lifestyle That <span className="text-yellow-400">Moves You Forward</span>
      </motion.h1>

      <div className="max-w-7xl mx-auto px-6 md:px-8 py-12 md:py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left side - Image */}
          <motion.div
            ref={imageRef}
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, x: -50 }}
            animate={imageInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="./Sara.jpeg"
                alt="Fitness athlete"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
          </motion.div>

          {/* Right side - Content */}
          <div className="flex flex-col justify-center">
            {/* Features with HoverEffect */}
            <HoverEffect items={features} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurGym;