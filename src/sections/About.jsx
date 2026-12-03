import { useEffect } from 'react'
import './About.css'

export default function About() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.15 }
    )
    document.querySelectorAll('#about .reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="about">
      <div className="about__inner container">
        <div className="about__text reveal">
          <span className="section-label">About</span>
          <h2 className="about__heading">Telling Stories<br /><em>Through the Lens</em></h2>
          <p className="about__bio">
            May Thant Sin Tun is a Film and Media Studies student at Columbia University with a strong interest in filmmaking and storytelling.
            In 2026, she directed a few short films while continuing to develop her creative voice through screenwriting and visual storytelling.
          </p>
          <p className="about__bio">
            She works at Columbia University Information Technology as an Assistant Service Technician and completed an internship at Sony Music Entertainment in Marketing and Archives. Beyond film, she is also a Burmese professional traditional dancer who began training at age 11, and has an experience as a restaurant assistant manager. Outside of work and school, she enjoys running, music, and movies.
          </p>
          <div className="about__disciplines">
            <span>Directing</span>
            <span>Short Films</span>
            <span>Screenwriting</span>
            <span>Visual Storytelling</span>
          </div>
        </div>
        <div className="about__image-wrap reveal reveal-delay-2">
          <img
            src="/images/about/may.jpg"
            alt="May Thant Sin Tun with camera"
            className="about__photo"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
