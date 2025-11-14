import React from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Capabilities from './components/Capabilities'
import Highlights from './components/Highlights'
import Footer from './components/Footer'

function App() {
  return (
    <div className="bg-vyomCharcoal text-gray-200">
      <main className="pt-20">
        <Hero />
        <About />
        <Capabilities />
        <Highlights />
      </main>
      <Footer />
    </div>
  )
}

export default App
