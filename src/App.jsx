import Header from './components/Header'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Work from './sections/Work'
import Scripts from './sections/Scripts'
import Contact from './sections/Contact'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Work />
        <Scripts />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
