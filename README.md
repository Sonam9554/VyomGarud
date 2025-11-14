# VyomGarud - Advanced UAV Systems Website

A modern, responsive front-end website showcasing VyomGarud’s UAV capabilities, mission, highlights, and contact information. Built with **React**, **Tailwind CSS**, and **Framer Motion** for smooth animations and interactivity.

---

## Project Overview
VyomGarud is a showcase website for **next-generation Unmanned Aerial Vehicle (UAV) systems**, highlighting:  
- Autonomous flight and AI-driven navigation  
- Mission-specific payloads and modular design  
- Military-grade reliability and industrial applications  

The website demonstrates **modern front-end practices** including responsive layouts, interactive cards, smooth scroll animations, and hover effects.

---

## Features
- **Hero Section:** Animated title with typing tagline and a call-to-action button  
- **About Section:** Company mission with highlighted branding text  
- **Capabilities Section:** Grid of UAV capabilities with scroll-in animation and hover effects  
- **Highlights Section:** Core features with interactive hover glow on cards  
- **Footer Section:** Contact form, company info, and responsive layout  
- Fully **responsive** across devices (mobile, tablet, desktop)  
- Smooth animations using **Framer Motion**  
- Consistent **orange (#ff7b00) accent color** throughout the site

---

## Setup
Follow these steps to run the project locally:

1. **Clone the repository**
git clone <your-github-repo-url>
cd <your-project-folder>

2. **Install Dependencies**
npm install 
npm install react-router-dom
npm install lucide-react 
npm install framer-motion 
npx tailwindcss init -p 
npm install postcss autoprefixer   
npm install -D tailwindcss@3     

3. **Run the development server**
npm start/npm run dev

4. **Open http://localhost:1573
 in your browser**

5. **Build for production**
npm run build


## Design Notes

Frameworks / Libraries: React, Tailwind CSS, Framer Motion, lucide-react, react-router-dom, postcss, autoprefixer

**Component Structure:**

- **Hero.js** – Animated heading with typing effect

- **About.js** – Company overview with right-side element

- **Capabilities.js** – Scroll-in fade grid with hover effects

- **Highlights.js** – Interactive feature cards

- **Footer.js** – Contact form and company info

**Animations:**

**Smooth fade**-in and slide-up animations for sections

Hover effects on cards and buttons (color changes)

Typing animation in the Hero section

**Responsive Design**: Mobile-first with adaptable grids and typography

**Color Scheme**: Primary #ff7b00 (orange), Background #121212 / #0a0a0a, Text white/gray

**Accessibility**: Focus indicators on inputs, hover states for interactive elements
