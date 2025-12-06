import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import Hero from './Sections/Hero.jsx'
import About from './Sections/About.jsx'
import Services from './Sections/Services.jsx'
import OurGym from './Sections/OurGym.jsx'
import OurCoaches from './Sections/OurCoches.jsx'
import Subscription from './Sections/Subscription.jsx'
import Join from './Sections/Join.jsx'
import Footer from './Sections/Footer.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Hero />
    <About />
    <Services />
    <OurGym />
    <OurCoaches />
    <Subscription />
    <Join />
    <Footer />
  </StrictMode>,
)
