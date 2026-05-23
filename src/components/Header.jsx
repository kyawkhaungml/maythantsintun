import { useState, useEffect } from 'react'
import './Header.css'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = () => setMenuOpen(false)

  return (
    <header className={`header${scrolled ? ' header--scrolled' : ''}`}>
      <div className="header__inner container">
        <a href="#" className="header__logo">MAY THANT SIN TUN</a>

        <nav className="header__nav">
          <a href="#about" className="header__link">About</a>
          <a href="#work" className="header__link">Work</a>
          <a href="#contact" className="header__link">Contact</a>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="header__link header__resume">Resume</a>
        </nav>

        <button
          className={`header__burger${menuOpen ? ' header__burger--open' : ''}`}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      <div className={`header__mobile-nav${menuOpen ? ' header__mobile-nav--open' : ''}`}>
        <a href="#work" onClick={handleNavClick}>Work</a>
        <a href="#about" onClick={handleNavClick}>About</a>
        <a href="#contact" onClick={handleNavClick}>Contact</a>
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" onClick={handleNavClick}>Resume</a>
      </div>
    </header>
  )
}
