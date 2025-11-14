import React from "react";
import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";

const Highlights = () => {
  const highlights = [
    {
      title: "Military-Grade Reliability",
      desc: "Rugged, weather-resistant UAVs designed for performance under extreme conditions.",
    },
    {
      title: "AI-Driven Autonomy",
      desc: "Adaptive flight intelligence for decision-making and precision navigation.",
    },
    {
      title: "Modular Design",
      desc: "Easily customizable systems to meet specific operational requirements.",
    },
  ];

  // Create an array of animation controls for each card
  const controls = highlights.map(() => useAnimation());

  useEffect(() => {
    let current = 0;

    const animateSequence = () => {
      // Reset all cards
      controls.forEach((c) => c.set({ scale: 1, boxShadow: "0 0 0px rgba(255,123,0,0)" }));

      // Animate the current card
      controls[current].start({
        scale: [1, 1.08, 1],
        boxShadow: [
          "0 0 0px rgba(255,123,0,0)",
          "0 0 35px rgba(255,123,0,0.8)",
          "0 0 0px rgba(255,123,0,0)",
        ],
        transition: { duration: 2, ease: "easeInOut" },
      }).then(() => {
        // Move to the next card in the sequence
        current = (current + 1) % highlights.length;
        animateSequence();
      });
    };

    animateSequence();
  }, [controls, highlights.length]);

  return (
    <section
      id="highlights"
      className="bg-[#0a0a0a] text-gray-300 py-20 px-6 md:px-16 lg:px-24 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-10">
          Why VyomGarud?
        </h2>

        <div className="grid gap-10 md:grid-cols-3">
          {highlights.map((h, i) => (
            <motion.div
              key={i}
              animate={controls[i]} // use the animation control
              className="flex flex-col items-center text-center bg-[#111] rounded-2xl p-8 shadow-md"
            >
              <div className="w-12 h-12 bg-[#ff7b00] rounded-full flex items-center justify-center text-black font-bold text-xl mb-4 shadow-lg">
                {i + 1}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{h.title}</h3>
              <p className="text-gray-400 text-sm">{h.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highlights;
