import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  const tagline =
    "Empowering innovation through technology — where ideas take flight.";

  return (
    <section className="bg-[#ff7b00] text-white flex flex-col md:flex-row items-center justify-between px-8 md:px-16 lg:px-24 xl:px-32 py-16 md:py-24 relative overflow-hidden">
      
      {/* White right-side element */}
      <div className="hidden lg:block absolute top-0 right-0 h-full w-10 bg-white z-0"></div>

      {/* Left content */}
      <div className="flex-1 text-center md:text-left space-y-6 z-10">
        {/* Heading */}
        <motion.h1
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          VyomGarud
        </motion.h1>

        {/* Typing Tagline */}
        <motion.p
          className="text-lg md:text-xl max-w-md opacity-90 font-light min-h-[60px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <TypingText text={tagline} speed={70} pauseTime={2500} />
        </motion.p>

        {/* Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <button className="bg-white text-[#ff7b00] px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition">
            Get Started
          </button>
        </motion.div>
      </div>

      {/* Optional right image */}
      <div className="flex-1 mt-10 md:mt-0 flex justify-center md:justify-end z-10">
        {/* <img src={logo} alt="Drone" className="w-72 md:w-96 object-contain drop-shadow-lg" /> */}
      </div>

      {/* Soft gradient overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-[#ff7b00] to-[#ff9f3c] opacity-10 pointer-events-none"></div>
    </section>
  );
};

// ✅ Smooth continuous typing (no deletion)
const TypingText = ({ text, speed = 70, pauseTime = 2500 }) => {
  const [displayed, setDisplayed] = React.useState("");
  const [loop, setLoop] = React.useState(0);

  React.useEffect(() => {
    let index = 0;
    let typingInterval;

    const startTyping = () => {
      typingInterval = setInterval(() => {
        if (index < text.length) {
          setDisplayed(text.slice(0, index + 1));
          index++;
        } else {
          clearInterval(typingInterval);
          setTimeout(() => {
            setDisplayed("");
            index = 0;
            setLoop((prev) => prev + 1);
          }, pauseTime);
        }
      }, speed);
    };

    startTyping();

    return () => clearInterval(typingInterval);
  }, [text, speed, pauseTime, loop]);

  return (
    <span>
      {displayed}
      <span className="animate-pulse"></span>
    </span>
  );
};

export default Hero;
