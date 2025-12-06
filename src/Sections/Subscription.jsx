import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Dumbbell, Zap, Crown } from "lucide-react";

const pricingPlans = [
  {
    id: 1,
    icon: Dumbbell,
    name: "Basic",
    description: "Perfect for those just starting their fitness journey.",
    price: 15,
    period: "month",
    features: [
      "3 Group Classes/Week",
      "Basic Gym Access",
      "Free Intro Session",
      "Locker Use",
    ],
    buttonText: "Join Now",
    highlighted: false,
  },
  {
    id: 2,
    icon: Zap,
    name: "Pro",
    description: "For dedicated athletes seeking maximum results.",
    price: 30,
    period: "month",
    features: [
      "All Basic Features",
      "Unlimited Group Classes",
      "Programs & Body Tracking",
      "1 Personal Training Session/Month",
    ],
    buttonText: "Get Started",
    highlighted: true,
  },
  {
    id: 3,
    icon: Crown,
    name: "Elite",
    description: "Everything you want for full support.",
    price: 55,
    period: "month",
    features: [
      "All Pro Features",
      "4 Personal Training Sessions/Month",
      "Weekly Personal Coaching",
      "VIP Booking & Priority Support",
    ],
    buttonText: "Go Elite Now",
    highlighted: false,
  },
];

export default function Subscription() {
  const [billingPeriod, setBillingPeriod] = useState("monthly");

  return (
    <div className="min-h-screen bg-black text-white py-20 px-4" id="program">
      <nav className="relative z-10">
        <motion.button
          className="flex items-center gap-2 text-sm group"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          whileHover={{ x: 5 }}
        >
          <span className="w-2 h-2 bg-yellow-400 rounded-full group-hover:scale-125 transition-transform"></span>
          Services
        </motion.button>
      </nav>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.h1
          className="text-5xl md:text-6xl lg:text-7xl font-bold text-center mb-4"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Flexible Options for Beginners, Regulars, and Hardcore{" "}
          <span className="text-yellow-400">Athletes</span>
        </motion.h1>

        {/* Billing Toggle */}
        <motion.div
          className="flex justify-center gap-2 mb-16"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <button
            onClick={() => setBillingPeriod("monthly")}
            className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
              billingPeriod === "monthly"
                ? "bg-yellow-400 text-black"
                : "bg-zinc-800 text-white hover:bg-zinc-700"
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingPeriod("anually")}
            className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
              billingPeriod === "anually"
                ? "bg-yellow-400 text-black"
                : "bg-zinc-800 text-white hover:bg-zinc-700"
            }`}
          >
            Anually
          </button>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.id}
              className="relative group"
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ 
                duration: 0.7, 
                delay: index * 0.2,
                ease: "easeOut"
              }}
              whileHover={{ y: -12, scale: 1.02 }}
            >
              <div className="relative bg-zinc-900 border border-zinc-800 rounded-3xl p-8 h-full transition-all duration-300 group-hover:border-yellow-400 group-hover:shadow-2xl group-hover:shadow-yellow-400/20">
                {/* Icon */}
                <motion.div 
                  className="w-14 h-14 bg-zinc-800 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:bg-yellow-400"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <plan.icon
                    className="text-white transition-all duration-300 group-hover:text-black"
                    size={28}
                    strokeWidth={2}
                  />
                </motion.div>

                {/* Plan Name & Description */}
                <h3 className="text-3xl font-bold mb-2">{plan.name}</h3>
                <p className="text-gray-400 text-sm mb-6">{plan.description}</p>

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <motion.span 
                      className="text-5xl font-bold"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + index * 0.2 }}
                    >
                      ${plan.price}
                    </motion.span>
                    <span className="text-gray-400">/{plan.period}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-8">
                  <p className="text-sm font-semibold mb-4 text-gray-300">
                    Features
                  </p>
                  <ul className="space-y-3">
                    {plan.features.map((feature, idx) => (
                      <motion.li 
                        key={idx} 
                        className="flex items-start gap-3"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.6 + index * 0.2 + idx * 0.1 }}
                      >
                        <div className="mt-0.5 w-5 h-5 rounded-full bg-zinc-800 flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-yellow-400">
                          <Check
                            size={14}
                            className="text-white transition-all duration-300 group-hover:text-black"
                            strokeWidth={3}
                          />
                        </div>
                        <span className="text-gray-300 text-sm leading-relaxed">
                          {feature}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <motion.button
                  className="w-full py-4 rounded-full font-semibold transition-all duration-300
                           bg-zinc-800 text-white hover:bg-yellow-400 hover:text-black"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {plan.buttonText}
                </motion.button>

                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="absolute inset-0 rounded-3xl bg-yellow-400/5 blur-xl"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}