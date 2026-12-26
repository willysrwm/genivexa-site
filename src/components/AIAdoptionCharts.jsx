import { Link } from 'react-router-dom'

const adoptionTrend = [
  { year: '2023', value: 8.7 },
  { year: '2024', value: 14.2 },
  { year: '2025', value: 20.2 },
]

const commonAITasks = [
  { label: 'Analyse written language', value: 11.8 },
  { label: 'Generate images, video or audio', value: 9.5 },
  { label: 'Generate written or spoken language', value: 8.8 },
  { label: 'Convert speech to machine-readable text', value: 7.2 },
]

const adoptionByIndustry = [
  { label: 'Information & communication', value: 57.51 },
  { label: 'Professional & scientific services', value: 36.90 },
  { label: 'Wholesale trade', value: 23.17 },
  { label: 'Real estate', value: 20.11 },
  { label: 'Manufacturing', value: 19.46 },
  { label: 'Construction', value: 11.21 },
]

const adoptionBySize = [
  { label: 'Small firms', value: 17.4, note: 'Small enterprises' },
  { label: 'All firms', value: 20.2, note: 'OECD average' },
  { label: 'Large firms', value: 52, note: 'Large enterprises' },
]

export default function AIAdoptionCharts() {
  const points = adoptionTrend.map((item, index) => ({
    ...item,
    x: 64 + index * 220,
    y: 220 - (item.value / 25) * 170,
  }))
  const line = points.map(point => `${point.x},${point.y}`).join(' ')

  return (
    <section className="ai-adoption-section relative overflow-hidden bg-gradient-to-b from-sky-50 via-white to-indigo-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-sky-200 bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-sky-700 shadow-sm">
            Business intelligence · Real-world data
          </span>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
            AI adoption is growing — but the gap remains
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            A snapshot of AI adoption across OECD businesses, using published figures rather than promotional estimates.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-sky-100 bg-white p-6 shadow-lg shadow-sky-900/5 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.16em] text-sky-700">01 · Adoption trend</p>
                <h3 className="mt-2 text-xl font-extrabold text-slate-900">Businesses using AI</h3>
                <p className="mt-1 text-sm text-slate-500">Share of firms across OECD countries</p>
              </div>
              <span className="rounded-2xl bg-sky-50 px-3 py-2 text-2xl font-black text-sky-700">20.2%</span>
            </div>

            <div className="mt-6 rounded-2xl bg-gradient-to-br from-sky-50 to-indigo-50 p-3 sm:p-4">
              <svg viewBox="0 0 560 270" role="img" aria-label="Line chart: firms using AI increased from 8.7 percent in 2023 to 14.2 percent in 2024 and 20.2 percent in 2025." className="h-auto w-full">
                {[0, 5, 10, 15, 20, 25].map(value => {
                  const y = 220 - (value / 25) * 170
                  return (
                    <g key={value}>
                      <line x1="54" y1={y} x2="520" y2={y} className="chart-gridline" stroke="#cbd5e1" strokeDasharray="4 6" />
                      <text x="42" y={y + 4} textAnchor="end" className="chart-axis-label" fontSize="11" fill="#64748b">{value}%</text>
                    </g>
                  )
                })}
                <polyline points={line} fill="none" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                <path d={`M ${points[0].x} ${points[0].y} ${points.map(point => `L ${point.x} ${point.y}`).join(' ')} L ${points[2].x} 220 L ${points[0].x} 220 Z`} fill="#38bdf8" opacity="0.13" />
                {points.map(point => (
                  <g key={point.year} className="group/point cursor-pointer outline-none" tabIndex="0" role="img" aria-label={`${point.year}: ${point.value}%`}>
                    <circle cx={point.x} cy={point.y} r="8" fill="#fff" stroke="#0284c7" strokeWidth="4" className="origin-center transition-transform duration-300 ease-out group-hover/point:scale-150 group-focus/point:scale-150" />
                    <text x={point.x} y={point.y - 17} textAnchor="middle" className="chart-value-label" fontSize="15" fontWeight="800" fill="#075985">{point.value}%</text>
                    <text x={point.x} y="246" textAnchor="middle" className="chart-year-label" fontSize="13" fontWeight="700" fill="#475569">{point.year}</text>
                  </g>
                ))}
              </svg>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              AI use among firms more than doubled between 2023 and 2025. The figures describe reported adoption, not proof that every implementation delivers business value.
            </p>
          </article>

          <article className="rounded-3xl border border-violet-100 bg-white p-6 shadow-lg shadow-violet-900/5 sm:p-8">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.16em] text-violet-700">02 · Adoption gap</p>
              <h3 className="mt-2 text-xl font-extrabold text-slate-900">Adoption by company size</h3>
              <p className="mt-1 text-sm text-slate-500">Firms reporting AI use · 2025</p>
            </div>

            <div className="mt-8 space-y-7">
              {adoptionBySize.map((item, index) => (
                <div key={item.label} className="group/chart-row rounded-xl p-2 -mx-2 transition-all duration-300 hover:bg-slate-50 hover:shadow-sm focus-within:bg-slate-50">
                  <div className="mb-2 flex items-end justify-between gap-3 transition-transform duration-300 group-hover/chart-row:translate-x-1">
                    <div>
                      <p className="font-bold text-slate-800">{item.label}</p>
                      <p className="text-xs text-slate-500">{item.note}</p>
                    </div>
                    <p className="text-xl font-black tabular-nums text-slate-900">{item.value}%</p>
                  </div>
                  <div className="h-4 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${index === 0 ? 'bg-gradient-to-r from-cyan-400 to-sky-500' : index === 1 ? 'bg-gradient-to-r from-indigo-400 to-violet-500' : 'bg-gradient-to-r from-fuchsia-400 to-violet-600'}`}
                      style={{ width: `${(item.value / 60) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-amber-100 bg-amber-50 p-4">
              <p className="text-sm font-bold text-amber-900">What this means for smaller businesses</p>
              <p className="mt-1 text-sm leading-relaxed text-amber-800">
                There is room to catch up. Start with a focused, low-risk use case, check the total cost and keep human oversight where it matters.
              </p>
            </div>
          </article>
        </div>

        <article className="mt-6 rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg shadow-emerald-900/5 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.16em] text-emerald-700">03 · Industry comparison</p>
              <h3 className="mt-2 text-xl font-extrabold text-slate-900">Where are businesses using AI most?</h3>
              <p className="mt-1 text-sm text-slate-500">Selected OECD industries · 2025 · Enterprises with 10+ employees</p>
            </div>
            <span className="rounded-2xl bg-emerald-50 px-3 py-2 text-sm font-extrabold text-emerald-800">Share using AI</span>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-6">
            {adoptionByIndustry.map((item, index) => {
              const height = (item.value / 60) * 68
              const tones = [
                'from-emerald-400 to-teal-500',
                'from-sky-400 to-blue-500',
                'from-violet-400 to-indigo-500',
                'from-cyan-400 to-teal-500',
                'from-fuchsia-400 to-purple-500',
                'from-amber-400 to-orange-500',
              ]
              return (
                <div
                  key={item.label}
                  className="group/lollipop relative flex min-h-56 flex-col items-center justify-end overflow-hidden rounded-2xl border border-slate-100 bg-gradient-to-b from-slate-50 to-white px-3 pb-4 pt-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/10 focus-within:-translate-y-1"
                  tabIndex="0"
                  role="img"
                  aria-label={`${item.label}: ${item.value.toFixed(1)} percent of businesses using AI`}
                >
                  <div className="relative mb-3 flex h-36 w-full items-end justify-center">
                    <div className="absolute bottom-0 h-full w-px bg-slate-200" />
                    <div
                      className={`absolute bottom-0 w-1.5 rounded-full bg-gradient-to-t ${tones[index]} transition-all duration-500 ease-out group-hover/lollipop:w-2.5`}
                      style={{ height: `${height}%` }}
                    />
                    <div
                      className={`absolute z-10 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br ${tones[index]} shadow-md ring-4 ring-white transition-all duration-300 ease-out group-hover/lollipop:scale-150 group-hover/lollipop:shadow-lg`}
                      style={{ bottom: `calc(${height}% - 10px)` }}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    </div>
                    <span
                      className="absolute text-lg font-black tabular-nums text-slate-900 transition-all duration-300 group-hover/lollipop:-translate-y-1"
                      style={{ bottom: `calc(${height}% + 12px)` }}
                    >
                      {item.value.toFixed(1)}%
                    </span>
                  </div>
                  <p className="max-w-40 text-xs font-bold leading-snug text-slate-700 transition-colors duration-300 group-hover/lollipop:text-emerald-800">
                    {item.label}
                  </p>
                  <span className="mt-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400">
                    {String(index + 1).padStart(2, '0')} · Industry
                  </span>
                </div>
              )
            })}
          </div>

          <p className="mt-6 rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-sm leading-relaxed text-emerald-950">
            The gap between industries is substantial. These figures describe adoption, not the return on investment or suitability of AI for every business.
          </p>
          <p className="mt-4 text-xs leading-relaxed text-slate-500">
            Source: OECD Data Explorer, “ICT Access and Usage by Businesses” (2025), measure: businesses using AI, enterprises with 10 or more employees. Values shown for selected industries; not all sectors are displayed.
            {' '}<a href="https://data-explorer.oecd.org/vis?df%5Bag%5D=OECD.STI.DEP&df%5Bds%5D=dsDisseminateFinalDMZ&df%5Bid%5D=DSD_ICT_B%40DF_BUSINESSES&df%5Bvs%5D=1.0&dq=OECD.A.G14_B...S_GE10&ly%5Bcl%5D=TIME_PERIOD&pd=2020%2C&pg=0&snb=5&tm=ict+usage+&to%5BTIME_PERIOD%5D=false&vw=tb" target="_blank" rel="noreferrer" className="font-bold text-emerald-700 underline underline-offset-4 hover:text-emerald-900">Open OECD dataset ↗</a>
          </p>
        </article>

        <article className="mt-6 rounded-3xl border border-amber-100 bg-white p-6 shadow-lg shadow-amber-900/5 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.16em] text-amber-700">04 · Practical AI use cases</p>
              <h3 className="mt-2 text-xl font-extrabold text-slate-900">What are businesses using AI for?</h3>
              <p className="mt-1 text-sm text-slate-500">Most frequently reported AI technology uses · EU · 2025</p>
            </div>
            <span className="rounded-2xl bg-amber-50 px-3 py-2 text-sm font-extrabold text-amber-800">Share of enterprises</span>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {commonAITasks.map((item, index) => (
              <div key={item.label} className="group/bubble flex min-h-44 flex-col items-center justify-center rounded-2xl border border-slate-100 bg-gradient-to-b from-slate-50 to-white p-3 text-center transition-all duration-300 hover:-translate-y-2 hover:border-amber-200 hover:shadow-xl hover:shadow-amber-900/10 focus-within:-translate-y-2">
                <div className={["flex h-24 w-24 items-center justify-center rounded-full text-lg font-black tabular-nums text-white shadow-lg ring-4 ring-white transition-all duration-300 ease-out group-hover/bubble:scale-110 group-hover/bubble:rotate-3 group-hover/bubble:shadow-xl", "bg-gradient-to-br from-amber-400 to-orange-500", "bg-gradient-to-br from-rose-400 to-pink-500", "bg-gradient-to-br from-violet-400 to-fuchsia-500", "bg-gradient-to-br from-sky-400 to-cyan-500"][index]}>{item.value.toFixed(1)}%</div>
                <p className="mt-4 text-xs font-bold leading-snug text-slate-700 transition-colors duration-300 group-hover/bubble:text-slate-950">{item.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 rounded-2xl border border-amber-100 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950">
            These are reported technology uses, not exclusive categories. One enterprise may use more than one type of AI.
          </p>
          <p className="mt-4 text-xs leading-relaxed text-slate-500">
            Source: Eurostat, “20% of EU enterprises use AI technologies” (11 December 2025), enterprises with 10 or more employees. Figures are the share of all EU enterprises reporting each listed use.
            {' '}<a href="https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20251211-2" target="_blank" rel="noreferrer" className="font-bold text-amber-700 underline underline-offset-4 hover:text-amber-900">Read Eurostat release ↗</a>
          </p>
        </article>

        <div className="mt-7 flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white/80 px-5 py-4 text-xs leading-relaxed text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Source: OECD, “AI use by individuals surges across the OECD as adoption by firms continues to expand” (2026). Values: 8.7% (2023), 14.2% (2024), 20.2% (2025); small firms 17.4%, large firms 52.0%.
          </p>
          <a href="https://www.oecd.org/en/about/news/announcements/2026/01/ai-use-by-individuals-surges-across-the-oecd-as-adoption-by-firms-continues-to-expand.html" target="_blank" rel="noreferrer" className="shrink-0 font-bold text-sky-700 underline decoration-sky-300 underline-offset-4 hover:text-sky-900">
            Read OECD source ↗
          </a>
        </div>
        <p className="mt-4 text-center text-xs text-slate-500">
          Figures are OECD-wide and should not be interpreted as Madagascar-specific adoption rates.
        </p>
        <div className="mt-6 text-center">
          <Link to="/solution-finder" className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-200">
            Find a practical starting point <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
