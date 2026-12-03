import { useEffect } from 'react'
import './Scripts.css'

const scripts = [
  {
    title: 'The Walrus',
    year: '2026',
    detail: 'Episode 2 · Final Script',
    file: '/scripts/the-walrus-ep2.pdf',
  },
]

export default function Scripts() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    document.querySelectorAll('#scripts .reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="scripts" className="scripts">
      <div className="container">
        <div className="scripts__header reveal">
          <h2 className="scripts__heading">Scripts</h2>
        </div>
        <ul className="scripts__list">
          {scripts.map(script => (
            <li key={script.file} className="reveal">
              <a
                href={script.file}
                target="_blank"
                rel="noopener noreferrer"
                className="script-row"
              >
                <span className="script-row__year">{script.year}</span>
                <span className="script-row__text">
                  <span className="script-row__title">{script.title}</span>
                  <span className="script-row__detail">{script.detail}</span>
                </span>
                <span className="script-row__btn">Read</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
