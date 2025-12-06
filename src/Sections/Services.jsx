import React, { useState, useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence, useInView } from "framer-motion";

const Services = () => {
  const [hoveredService, setHoveredService] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [currentPos, setCurrentPos] = useState({ x: 0, y: 0 });
  const animationRef = useRef(null);
  
  // Refs for scroll animations
  const containerRef = useRef(null);
  const containerInView = useInView(containerRef, { once: true, margin: "-100px" });

  const services = [
    {
      id: 1,
      title: "PERSONAL TRAINING",
      image: "solo.jpg",
      description: "One-on-one customized fitness programs tailored to your goals"
    },
    {
      id: 2,
      title: "GROUP TRAINING",
      image: "group.jpg",
      description: "Dynamic group sessions for motivation and community support"
    },
    {
      id: 3,
      title: "CORPORATE TRAINING",
      image: "corporate.jpg",
      description: "Comprehensive wellness programs for your team"
    }
  ];

  const handleMouseMove = (e) => {
    setMousePos({ x: e.clientX + 20, y: e.clientY + 20 });
  };

  // Smooth animation loop for floating image
  useEffect(() => {
    const animate = () => {
      setCurrentPos(prev => ({
        x: prev.x + (mousePos.x - prev.x) * 0.15,
        y: prev.y + (mousePos.y - prev.y) * 0.15
      }));
      animationRef.current = requestAnimationFrame(animate);
    };

    if (hoveredService) {
      animationRef.current = requestAnimationFrame(animate);
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [mousePos, hoveredService]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2
      }
    }
  };

  const serviceItemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  };

  return (
    <div 
      className="min-h-screen bg-black text-white relative overflow-hidden" id="services"
      onMouseMove={handleMouseMove}
    >
      {/* Floating Image */}
      <AnimatePresence>
        {hoveredService && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none fixed z-50"
            style={{
              left: `${currentPos.x}px`,
              top: `${currentPos.y}px`
            }}
          >
            <img
              src={services.find(s => s.id === hoveredService)?.image}
              alt="Service preview"
              className="w-80 h-56 object-cover rounded-lg shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fixed yellow blur */}
      <motion.div 
        className="absolute top-[150px] left-[-150px] w-[500px] h-[500px] bg-yellow-400 blur-[150px] rounded-full opacity-20 pointer-events-none"
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 0.2, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />
      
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
          Services
        </motion.button>
      </nav>

      {/* Services List */}
      <motion.div 
        ref={containerRef}
        className="max-w-5xl flex flex-col mr-10 mx-auto px-8 mt-20 relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate={containerInView ? "visible" : "hidden"}
      >
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            className="border-t border-gray-800 py-8 cursor-pointer group relative"
            variants={serviceItemVariants}
            onMouseEnter={() => setHoveredService(service.id)}
            onMouseLeave={() => setHoveredService(null)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-8 flex-1">
                <motion.h2
                  className="text-4xl md:text-6xl font-bold"
                  animate={{
                    color: hoveredService === service.id ? "#ffffff" : "#4b5563",
                    x: hoveredService === service.id ? 20 : 0
                  }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  {service.title}
                </motion.h2>
              </div>

              <motion.div
                animate={{
                  color: hoveredService === service.id ? "#ffffff" : "#4b5563",
                  rotate: hoveredService === service.id ? 0 : 45,
                  scale: hoveredService === service.id ? 1.25 : 1,
                  y: hoveredService === service.id ? -8 : 0
                }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <ArrowUpRight className="w-8 h-8" />
              </motion.div>
            </div>

            {/* Description on hover */}
            <motion.div
              initial={false}
              animate={{
                height: hoveredService === service.id ? "auto" : 0,
                marginTop: hoveredService === service.id ? 16 : 0
              }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <motion.p 
                className="text-gray-400 text-lg ml-0 md:ml-20"
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredService === service.id ? 1 : 0 }}
                transition={{ duration: 0.2, delay: hoveredService === service.id ? 0.1 : 0 }}
              >
                {service.description}
              </motion.p>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Services;