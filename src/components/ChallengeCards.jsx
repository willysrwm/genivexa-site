import { Link } from 'react-router-dom'
import { challenges } from '../data/challenges'

const accentStyles = {
  cyan: 'from-cyan-500/15 to-blue-500/5 border-cyan-200 hover:border-cyan-400 group-hover:text-cyan-700',
  violet: 'from-violet-500/15 to-fuchsia-500/5 border-violet-200 hover:border-violet-400 group-hover:text-violet-700',
  rose: 'from-rose-500/15 to-orange-500/5 border-rose-200 hover:border-rose-400 group-hover:text-rose-700',
  amber: 'from-amber-500/15 to-yellow-500/5 border-amber-200 hover:border-amber-400 group-hover:text-amber-700',
  blue: 'from-blue-500/15 to-indigo-500/5 border-blue-200 hover:border-blue-400 group-hover:text-blue-700',
  emerald: 'from-emerald-500/15 to-teal-500/5 border-emerald-200 hover:border-emerald-400 group-hover:text-emerald-700',
}

export default function ChallengeCards({ compact = false }) {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 ${compact ? 'xl:grid-cols-3' : 'lg:grid-cols-3'} gap-4 sm:gap-5`}>
      {challenges.map(challenge => (
        <Link
          key={challenge.id}
          to={`/solutions/${challenge.id}`}
          className={`group relative isolate overflow-hidden rounded-2xl border bg-gradient-to-br ${accentStyles[challenge.accent]} bg-white p-5 sm:p-6 shadow-sm transition-all duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300 focus-visible:ring-offset-2`}
        >
          <span className="absolute -right-5 -top-7 -z-10 text-8xl opacity-[0.07] transition-transform duration-500 motion-safe:group-hover:rotate-12 motion-safe:group-hover:scale-125" aria-hidden="true">{challenge.icon}</span>
          <div className="flex items-center justify-between gap-3 mb-5">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/90 text-2xl shadow-sm ring-1 ring-black/5 transition-transform duration-300 motion-safe:group-hover:scale-110 motion-safe:group-hover:-rotate-3" aria-hidden="true">{challenge.icon}</span>
            <span className="text-xs font-black tracking-[0.2em] text-slate-400">{challenge.number} / 06</span>
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug transition-colors">{challenge.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">{challenge.shortDescription}</p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-slate-800 transition-all duration-300 motion-safe:group-hover:gap-3">
            Explore this challenge <span aria-hidden="true">→</span>
          </span>
          <span className="pointer-events-none absolute inset-x-8 bottom-0 h-1 origin-left scale-x-0 rounded-full bg-gradient-to-r from-cyan-500 via-emerald-500 to-violet-500 transition-transform duration-500 motion-safe:group-hover:scale-x-100" />
        </Link>
      ))}
    </div>
  )
}
