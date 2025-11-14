import React from 'react'

const Footer = () => {
  return (
    <footer id="contact" className="bg-[#121212] text-gray-300 py-12 px-6 md:px-16 lg:px-24">
      <div className="max-w-6xl mx-auto grid gap-10 md:grid-cols-2">
        
        {/* Contact Form */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">Get in Touch</h3>
          <form className="flex flex-col gap-4">
            <input type="text" placeholder="Your Name" className="bg-[#1b1b1b] border border-gray-700 rounded-lg px-4 py-2 outline-none focus:border-[#ff7b00]" />
            <input type="email" placeholder="Your Email" className="bg-[#1b1b1b] border border-gray-700 rounded-lg px-4 py-2 outline-none focus:border-[#ff7b00]" />
            <textarea rows="4" placeholder="Your Message" className="bg-[#1b1b1b] border border-gray-700 rounded-lg px-4 py-2 outline-none focus:border-[#ff7b00]" />
            <button type="submit" className="bg-[#ff7b00] text-black font-semibold py-2 rounded-lg hover:bg-[#ff9133] transition">Send Message</button>
          </form>
        </div>

        {/* Company Info */}
        <div className="flex flex-col justify-center">
          <h3 className="text-2xl font-bold text-white mb-3">VyomGarud</h3>
          <p className="text-gray-400 mb-4">Advanced UAV Systems | Precision • Reliability • Autonomy</p>
          <p className="text-sm text-gray-500">© {new Date().getFullYear()} VyomGarud. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
