import React from 'react'

const About = () => {
  return (
    <section id="about" className="bg-[#0a0a0a] text-gray-300 py-20 px-6 md:px-16 lg:px-24">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">About VyomGarud</h2>
        <p className="text-lg leading-relaxed text-gray-400">
          At <span className="text-[#ff7b00] font-semibold">VyomGarud</span>, we engineer next-generation Unmanned Aerial Vehicle (UAV) systems built for precision, reliability, and intelligence.
          Our mission is to redefine aerial autonomy for defense, surveillance, and industrial applications through advanced AI-driven flight control and real-time data capabilities.
        </p>
      </div>
    </section>
  )
}

export default About
