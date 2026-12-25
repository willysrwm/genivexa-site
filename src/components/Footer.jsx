import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4 group">
              <img
                src="https://res.cloudinary.com/roq3tbxs/image/upload/v1789481875/Logo-Icon.png"
                alt=""
                className="h-12 w-auto bg-white rounded-lg p-1"
              />
              <span
                className="text-2xl font-black tracking-tight bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent"
                style={{ fontFamily: 'Poppins, sans-serif', letterSpacing: '-0.02em' }}
              >
                GeniVexa
              </span>
            </Link>
            <p className="text-slate-600 dark:text-gray-400 max-w-md leading-relaxed">
              Your Challenges. Our Solutions. We research practical technology and automation options to help freelancers, entrepreneurs, and small businesses move forward.
            </p>
            <p className="text-slate-500 dark:text-gray-500 text-sm mt-4">Powered by intelligent technology. Driven by real-world solutions.</p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Explore</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-slate-600 dark:text-gray-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors">Home</Link></li>
              <li><Link to="/outils" className="text-slate-600 dark:text-gray-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors">Solutions</Link></li>
              <li><Link to="/blog" className="text-slate-600 dark:text-gray-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors">Insights & guides</Link></li>
              <li><Link to="/a-propos" className="text-slate-600 dark:text-gray-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors">About GeniVexa</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Information</h3>
            <ul className="space-y-2">
              <li><Link to="/politique-de-confidentialite" className="text-slate-600 dark:text-gray-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors">Privacy policy</Link></li>
              <li><Link to="/mentions-legales" className="text-slate-600 dark:text-gray-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors">Legal notice</Link></li>
              <li><Link to="/affiliation" className="text-slate-600 dark:text-gray-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors">Affiliate disclosure</Link></li>
              <li><button type="button" onClick={() => window.dispatchEvent(new Event('genivexa:cookie-settings'))} className="text-slate-600 dark:text-gray-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors">Cookie preferences</button></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-300 dark:border-gray-800 text-center text-slate-500 dark:text-gray-500 text-sm">
          © {new Date().getFullYear()} GeniVexa. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
