import React from 'react';
import { motion } from 'framer-motion';

const Capabilities = () => {
  const capabilities = [
    {
      title: "Autonomous UAV Systems",
      desc: "Fully autonomous drones with AI-based navigation and obstacle avoidance for mission-critical environments.",
    },
    {
      title: "Aerial Surveillance",
      desc: "High-definition imaging and real-time data streaming optimized for defense and industrial security.",
    },
    {
      title: "Payload Integration",
      desc: "Customizable UAV platforms supporting diverse payloads including cameras, sensors, and communication modules.",
    },
    {
      title: "Mission Control Software",
      desc: "Advanced ground control systems offering precise flight management and mission analytics.",
    },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 50 }, // start lower
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        opacity: { duration: 1, ease: 'easeOut' }, // slow fade-in
        y: { duration: 1, ease: 'easeOut' },     // slower upward movement
      },
    },
  };

  return (
    <section
      id="capabilities"
      className="bg-[#121212] text-gray-300 py-20 px-6 md:px-16 lg:px-24 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">
          Our Capabilities
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((cap, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.6 }}
              className="bg-[#1b1b1b] border border-gray-700 rounded-xl p-6 transition-all duration-500 hover:border-[#ff7b00] group"
            >
              <h3 className="text-xl font-semibold text-white mb-3 transition-colors duration-300 group-hover:text-[#ff7b00]">
                {cap.title}
              </h3>
              <p className="text-gray-400 text-sm">{cap.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
