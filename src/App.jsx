import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import CookieConsent from './components/CookieConsent'

const Home = lazy(() => import('./pages/Home'))
const Tools = lazy(() => import('./pages/Tools'))
const Services = lazy(() => import('./pages/Services'))
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'))
const SolutionFinder = lazy(() => import('./pages/SolutionFinder'))
const ChallengeDetail = lazy(() => import('./pages/ChallengeDetail'))
const TestingMethodology = lazy(() => import('./pages/TestingMethodology'))
const Blog = lazy(() => import('./pages/Blog'))
const Article = lazy(() => import('./pages/Article'))
const About = lazy(() => import('./pages/About'))
const PolitiqueDeConfidentialite = lazy(() => import('./pages/PolitiqueDeConfidentialite'))
const MentionsLegales = lazy(() => import('./pages/MentionsLegales'))
const Affiliation = lazy(() => import('./pages/Affiliation'))

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Header />
      <main className="flex-grow">
        <Suspense fallback={<div className="min-h-[40vh] flex items-center justify-center px-4 text-slate-600" role="status" aria-live="polite">Loading page…</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/outils" element={<Tools />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:serviceSlug" element={<ServiceDetail />} />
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
        </Suspense>
      </main>
      <Footer />
      <CookieConsent />
    </div>
  )
}

export default App
