import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const About = () => {
  // Create refs for different sections
  const imageRef = useRef(null);
  const headingRef = useRef(null);
  const descriptionRef = useRef(null);
  const columnsRef = useRef(null);
  
  // Check if elements are in view
  const imageInView = useInView(imageRef, { once: true, margin: "-100px" });
  const headingInView = useInView(headingRef, { once: true, margin: "-100px" });
  const descriptionInView = useInView(descriptionRef, { once: true, margin: "-100px" });
  const columnsInView = useInView(columnsRef, { once: true, margin: "-100px" });

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  };

  const fadeInLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  };

  const fadeInRight = {
    hidden: { opacity: 0, x: 60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  return (
    <div className="min-h-screen bg-black text-white relative z-0 overflow-hidden" id="about">
      <div
        className="absolute top-[-150px] right-[-150px] w-[500px] h-[500px] bg-yellow-400 blur-[100px] rounded-full opacity-30 -z-1"
      ></div>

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

      {/* Main Content */}
      <div className="container mx-auto px-10 pb-16">
        <div className="grid lg:grid-cols-2 gap-0 items-start">
          {/* Left Side - Image */}
          <motion.div
            ref={imageRef}
            className="relative pt-6"
            initial="hidden"
            animate={imageInView ? "visible" : "hidden"}
            variants={fadeInLeft}
          >
            <div className="relative">
              <img
                src="./Threesome.jpeg"
                alt="Fitness athlete in gym"
                className="w-full max-w-md h-auto object-cover rounded-sm"
              />
              
              {/* Circular Badge - positioned at bottom left */}
              <motion.div
                className="absolute -bottom-8 -left-8 w-40 h-40 rounded-full flex items-center justify-center shadow-2xl"
                initial={{ opacity: 0, rotate: -180, scale: 0 }}
                animate={imageInView ? { opacity: 1, rotate: 0, scale: 1 } : {}}
                transition={{
                  duration: 1,
                  delay: 0.5,
                  ease: [0.6, -0.05, 0.01, 0.99]
                }}
              >
                <div className="text-center">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <path
                      id="curve"
                      d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                      fill="none"
                    />
                    <text className="text-[8px] font-bold fill-yellow-400">
                      <textPath href="#curve" startOffset="0%">
                        HEALTH • FITNESS • JUNIOR • HOT • LIFESTYLE • EVERYTHING •
                      </textPath>
                    </text>
                  </svg>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Side - Text Content */}
          <div className="space-y-4 pt-0 z-2">
            <motion.h1
              ref={headingRef}
              className="text-6xl xl:head-text font-medium"
              initial="hidden"
              animate={headingInView ? "visible" : "hidden"}
              variants={fadeInRight}
            >
              Empowering Every Body to Move Stronger, Live Better, and Go
              Further
            </motion.h1>

            <motion.p
              ref={descriptionRef}
              className="text-2xl text-gray-100 leading-relaxed max-w-2xl"
              initial="hidden"
              animate={descriptionInView ? "visible" : "hidden"}
              variants={fadeInUp}
              transition={{ delay: 0.3 }}
            >
              We believe fitness is more than just physical. It's about building
              confidence, discipline, and a lifestyle you can be proud of.
            </motion.p>

            {/* Two Column Text Section */}
            <motion.div
              ref={columnsRef}
              className="grid md:grid-cols-2 gap-8 pt-8"
              initial="hidden"
              animate={columnsInView ? "visible" : "hidden"}
              variants={staggerContainer}
            >
              <motion.div variants={fadeInUp}>
                <p className="text-md text-gray-300 leading-relaxed">
                  Founded with the vision of creating a space for all fitness
                  levels, our gym offers expert guidance, modern equipment, and
                  an uplifting atmosphere to help you achieve your goals.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <p className="text-md text-gray-300 leading-relaxed">
                  Whether you're a beginner or a seasoned athlete, we're here to
                  support your journey with personalized training, diverse
                  programs, and a community that motivates you every step of the
                  way.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;