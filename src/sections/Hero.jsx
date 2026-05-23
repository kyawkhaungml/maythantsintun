import { motion } from 'framer-motion'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__overlay" />
      <motion.div
        className="hero__content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      >
        <span className="hero__label">Filmmaking at Columbia University</span>
        <h1 className="hero__name">May Thant Sin Tun</h1>
        <p className="hero__tagline">The Most Personal, The Most Creative</p>
      </motion.div>
      <a href="#about" className="hero__scroll-arrow" aria-label="Scroll down">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </a>
    </section>
  )
}
