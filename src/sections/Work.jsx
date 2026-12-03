import { useEffect } from 'react'
import './Work.css'

const films = [
  {
    title: 'The Walrus TV Series',
    year: '2026',
    role: 'Director · Writer · Editor (Episode 2)\nDirector of Photography (Episode 3 and 4)',
    logline: 'The Walrus is a four-episode comedy, drama, and mystery web series following three new hires whose AI-like supervisor and a mysterious forbidden door lead them to uncover a corporate corruption scheme. The series explores career anxiety, corporate culture, and the growing influence of artificial intelligence in the workplace.',
    gradient: 'linear-gradient(160deg, #0d1b2a, #2c1810)',
    image: '/images/films/the-walrus.jpg',
    link: '',
  },
  {
    title: 'Bond',
    year: '2026',
    role: 'Director · Writer · Editor',
    logline: 'Describing how the connection between siblings shifts through intense emotions after their mother\'s passing.\n\nMy final project for fiction film making class.',
    gradient: 'linear-gradient(160deg, #2c1810, #8b4513)',
    image: '/images/films/bond.jpg',
    imagePosition: '65% center',
    link: 'https://drive.google.com/file/d/1s1ni3ZLkemFfhphaBM55yrzGF5_pUdDH/view',
  },
  {
    title: 'Office Hours',
    year: '2026',
    role: 'Assistant Camera',
    logline: 'Office Hours is a psychological horror and drama short film following a college student who discovers that her professor has been replaced by an uncanny look-alike. Inspired by real campus events, the film uses surrealism and horror to explore institutional power, academic censorship, and the consequences of speaking out.',
    gradient: 'linear-gradient(160deg, #0d1b2a, #2c1810)',
    image: '/images/films/office-hours.jpg',
    link: '',
  },
  {
    title: 'In Theory',
    year: '2026',
    role: 'Script Supervisor · Production Assistant',
    logline: 'Showcasing the dynamic between two friends with completely different personalities and interests.\n\nMy extra-curricular project for \'The 1 Train is Delayed\'.',
    gradient: 'linear-gradient(160deg, #1a1a2e, #4a3728)',
    image: '/images/films/in-theory.jpg',
    link: 'https://drive.google.com/file/d/1USvkV6unEr5ldlZXXAw2JpagsAXncpNg/view?usp=drivesdk',
  },
  {
    title: 'Exclusive',
    year: '2026',
    role: 'Director · Writer',
    logline: 'Portraying today\'s situationship culture between two girls - where love, confusion, silence, and emotional distance exist at the same time.\n\n My second time directing and my first time screenwriting.',
    gradient: 'linear-gradient(160deg, #3d2b1f, #c8845a)',
    image: '/images/films/exclusive.jpg',
    link: 'https://drive.google.com/file/d/1ud_I6WzVHbqW07ORx6--Rtc1bjXpv6F9/view',
  },
  {
    title: 'Her',
    year: '2026',
    role: 'Director',
    logline: 'A divorced couple reunites for dinner, where an intimate conversation slowly uncovers the love, resentment, and emotional distance still lingering between them.\n\nMy first film project, inspired by one of the scenes from HER (2013).',
    gradient: 'linear-gradient(160deg, #0d1b2a, #2c1810)',
    image: '/images/films/cartography.jpg',
    link: 'https://drive.google.com/file/d/1i23PMh-wfAZbB3PAcuxHlJUZnSub08IF/view',
  },
]

export default function Work() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    document.querySelectorAll('#work .reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="work" className="work">
      <div className="container">
        <div className="work__header reveal">
          <span className="section-label">Selected Works</span>
          <h2 className="work__heading">Films</h2>
        </div>
        <div className="work__grid">
          {films.map((film, i) => (
            <article
              key={film.title}
              className={`film-card reveal reveal-delay-${(i % 4) + 1}`}
            >
              <div className="film-card__poster" style={film.image ? {} : { background: film.gradient }}>
                {film.image
                  ? <img src={film.image} alt={film.title} className="film-card__poster-img" loading="lazy" style={film.imagePosition ? { objectPosition: film.imagePosition } : undefined} />
                  : <span className="film-card__poster-title">{film.title}</span>
                }
              </div>
              <div className="film-card__body">
                <span className="film-card__year">{film.year}</span>
                <h3 className="film-card__title">{film.title}</h3>
                <p className="film-card__role">{film.role}</p>
                <p className="film-card__logline">{film.logline}</p>
                {film.link ? (
                  <a
                    href={film.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="film-card__link-btn"
                  >
                    Watch
                  </a>
                ) : (
                  <span className="film-card__link-btn">Watch</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
