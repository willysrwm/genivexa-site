import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import CookieConsent from './components/CookieConsent'
import Home from './pages/Home'
import Tools from './pages/Tools'
import Services from './pages/Services'
import SolutionFinder from './pages/SolutionFinder'
import ChallengeDetail from './pages/ChallengeDetail'
import TestingMethodology from './pages/TestingMethodology'
import Blog from './pages/Blog'
import Article from './pages/Article'
import About from './pages/About'
import PolitiqueDeConfidentialite from './pages/PolitiqueDeConfidentialite'
import MentionsLegales from './pages/MentionsLegales'
import Affiliation from './pages/Affiliation'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/outils" element={<Tools />} />
          <Route path="/services" element={<Services />} />
          <Route path="/solution-finder" element={<SolutionFinder />} />
          <Route path="/solutions/:challengeId" element={<ChallengeDetail />} />
          <Route path="/testing-methodology" element={<TestingMethodology />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<Article />} />
          <Route path="/a-propos" element={<About />} />
          <Route path="/politique-de-confidentialite" element={<PolitiqueDeConfidentialite />} />
          <Route path="/mentions-legales" element={<MentionsLegales />} />
          <Route path="/affiliation" element={<Affiliation />} />
        </Routes>
      </main>
      <Footer />
      <CookieConsent />
    </div>
  )
}

export default App
