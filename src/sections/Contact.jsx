import { useEffect } from 'react'
import './Contact.css'

export default function Contact() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.15 }
    )
    document.querySelectorAll('#contact .reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="contact" className="contact">
      <div className="contact__inner container">
        <div className="reveal">
          <span className="section-label">Get In Touch</span>
          <h2 className="contact__heading">Let's Talk <em>Film.</em></h2>
          <p className="contact__sub">
            For collaborations, work opportunities, or just a conversation about cinema.
          </p>
          <a href="mailto:mt3814@columbia.edu" className="contact__email-btn">
            mt3814@columbia.edu
          </a>
          <div className="contact__socials">
            {/* Instagram */}
            <a href="https://www.instagram.com/maythantsin_tun?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="contact__social-link">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
              </svg>
            </a>
            {/* Facebook */}
            <a href="https://www.facebook.com/may.thant.sin.tun.2025" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="contact__social-link">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
            {/* LinkedIn */}
            <a href="https://www.linkedin.com/in/may-thant-sin-tun-1b628126a/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="contact__social-link">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="4"/>
                <path d="M8.5 11v8"/>
                <circle cx="8.5" cy="8" r="0.5" fill="currentColor"/>
                <path d="M12 19v-5a2 2 0 0 1 4 0v5"/>
                <path d="M12 14v5"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
