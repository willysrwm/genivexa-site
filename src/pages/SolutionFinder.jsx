import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { challenges } from '../data/challenges'
import { tools } from '../data/tools'

const budgetOptions = [
  { value: 'zero', label: 'Free / zero budget' },
  { value: 'small', label: 'Small budget' },
  { value: 'flexible', label: 'Flexible budget' },
]
const skillOptions = [
  { value: 'beginner', label: 'Beginner — I prefer simple steps' },
  { value: 'intermediate', label: 'Intermediate — I can configure tools' },
  { value: 'advanced', label: 'Advanced — I can handle technical setup' },
]
const urgencyOptions = [
  { value: 'now', label: 'I need a useful first step this week' },
  { value: 'soon', label: 'I can plan and test over the next month' },
  { value: 'explore', label: 'I am exploring options for later' },
]

export default function SolutionFinder() {
  const [searchParams] = useSearchParams()
  const requestedChallengeId = searchParams.get('challenge')
  const initialChallengeId = challenges.some(item => item.id === requestedChallengeId)
    ? requestedChallengeId
    : challenges[0].id
  const [challengeId, setChallengeId] = useState(initialChallengeId)
  const [budget, setBudget] = useState('zero')
  const [skill, setSkill] = useState('beginner')
  const [urgency, setUrgency] = useState('now')
  const [showPlan, setShowPlan] = useState(false)

  const challenge = useMemo(
    () => challenges.find(item => item.id === challengeId) || challenges[0],
    [challengeId]
  )

  const matchingTools = useMemo(
    () => tools.filter(tool => challenge.categories.includes(tool.category)).slice(0, 3),
    [challenge]
  )

  const plan = useMemo(() => {
    const firstStep = challenge.approach[0]
    const implementation = skill === 'beginner'
      ? 'Start with a manual checklist or a no-code option. Avoid connecting several services until the basic process works reliably.'
      : skill === 'intermediate'
        ? 'Compare two suitable no-code or low-code options, then build a small pilot with sample data before using live business information.'
        : 'Compare the build-versus-buy trade-off, integration requirements and maintenance burden. Prototype the critical workflow before scaling.'
    const costGuidance = budget === 'zero'
      ? 'Prioritise existing tools, free tiers and a manual process improvement. Check usage caps, export limits and upgrade triggers before relying on a free plan.'
      : budget === 'small'
        ? 'Set a monthly spending ceiling and test one paid feature only if it removes a measurable bottleneck. Include setup time and usage-based charges in the cost.'
        : 'Compare total cost of ownership, including seats, usage, integrations, support, migration and the time needed to maintain the solution.'
    const timing = urgency === 'now'
      ? 'This week: document one recurring task, choose a low-risk test case and define what a successful result would look like.'
      : urgency === 'soon'
        ? 'Over the next month: map the process, compare alternatives, run a limited pilot and review the results before wider adoption.'
        : 'For now: collect examples of the problem, note current costs and constraints, and revisit the shortlist when the need becomes concrete.'
    return { firstStep, implementation, costGuidance, timing }
  }, [challenge, budget, skill, urgency])

  return (
    <main className="py-12 sm:py-16">
      <Helmet>
        <html lang="en" />
        <title>Guided Solution Finder | GeniVexa</title>
        <meta name="description" content="Find a practical starting point for a business challenge based on your goal, budget, technical confidence and timeline." />
      </Helmet>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center max-w-3xl mx-auto mb-10">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-700 mb-3">Your Challenges. Our Solutions.</p>
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">Find a practical next step</h1>
          <p className="text-gray-600 text-lg leading-relaxed">
            Tell us what you want to improve. This guided decision aid turns your answers into a starting plan — without assuming that buying another tool is always the answer.
          </p>
        </header>

        <section aria-labelledby="finder-form-heading" className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-9 shadow-sm">
          <div className="mb-7">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">Your situation</p>
            <h2 id="finder-form-heading" className="mt-2 text-2xl font-extrabold text-slate-900">What would you like to solve?</h2>
            <p className="mt-2 text-sm text-slate-600">Choose the closest match. You can change your answers at any time.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="block sm:col-span-2">
              <span className="mb-2 block text-sm font-bold text-slate-800">1. Your main challenge</span>
              <select value={challengeId} onChange={event => { setChallengeId(event.target.value); setShowPlan(false) }} className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-800 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200">
                {challenges.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
              </select>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-800">2. Available budget</span>
              <select value={budget} onChange={event => { setBudget(event.target.value); setShowPlan(false) }} className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-800 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200">
                {budgetOptions.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-800">3. Technical confidence</span>
              <select value={skill} onChange={event => { setSkill(event.target.value); setShowPlan(false) }} className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-800 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200">
                {skillOptions.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
            </label>

            <label className="block sm:col-span-2">
              <span className="mb-2 block text-sm font-bold text-slate-800">4. Your timeline</span>
              <select value={urgency} onChange={event => { setUrgency(event.target.value); setShowPlan(false) }} className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-800 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200">
                {urgencyOptions.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
            </label>
          </div>

          <button type="button" onClick={() => setShowPlan(true)} className="mt-7 inline-flex w-full sm:w-auto items-center justify-center rounded-xl bg-emerald-600 px-6 py-3 font-extrabold text-white shadow-sm transition-colors hover:bg-emerald-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300">
            Build my starting plan <span className="ml-2" aria-hidden="true">→</span>
          </button>
        </section>

        {showPlan && (
          <section aria-live="polite" aria-labelledby="plan-heading" className="mt-8 rounded-3xl border border-emerald-200 bg-emerald-50/60 p-6 sm:p-9">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">Your guided starting plan</p>
            <h2 id="plan-heading" className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900">{challenge.title}</h2>
            <p className="mt-3 leading-relaxed text-slate-700">{challenge.intro}</p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <article className="rounded-2xl border border-white bg-white p-5">
                <h3 className="font-extrabold text-slate-900">Start with the problem</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{plan.firstStep}</p>
              </article>
              <article className="rounded-2xl border border-white bg-white p-5">
                <h3 className="font-extrabold text-slate-900">Choose an approach that fits your skills</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{plan.implementation}</p>
              </article>
              <article className="rounded-2xl border border-white bg-white p-5">
                <h3 className="font-extrabold text-slate-900">Keep costs under control</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{plan.costGuidance}</p>
              </article>
              <article className="rounded-2xl border border-white bg-white p-5">
                <h3 className="font-extrabold text-slate-900">Your next milestone</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{plan.timing}</p>
              </article>
            </div>

            <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6" aria-labelledby="matching-tools-heading">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">Explore the directory</p>
                  <h3 id="matching-tools-heading" className="mt-1 text-xl font-extrabold text-slate-900">Tools in relevant categories</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">These directory entries match the categories linked to your challenge. They are starting points for your own review, not personalised rankings or independently tested recommendations.</p>
                </div>
                <Link to="/outils" className="shrink-0 text-sm font-bold text-emerald-700 hover:text-emerald-900">Browse all tools →</Link>
              </div>
              {matchingTools.length > 0 ? (
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {matchingTools.map(tool => (
                    <article key={tool.id} className="flex flex-col rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-2xl" aria-hidden="true">{tool.icon}</span>
                        <span className="rounded-full bg-white px-2 py-1 text-[11px] font-semibold text-slate-600">{tool.category}</span>
                      </div>
                      <h4 className="mt-3 font-extrabold text-slate-900">{tool.name}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{tool.description}</p>
                      <p className="mt-3 text-xs font-semibold text-slate-700">{tool.pricing}</p>
                      <a href={tool.affiliateLink} target="_blank" rel={tool.isAffiliate ? 'noopener noreferrer sponsored' : 'noopener noreferrer'} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-900">
                        Visit provider <span aria-hidden="true">↗</span>
                      </a>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="mt-4 rounded-lg bg-slate-50 p-4 text-sm text-slate-600">No directory entries are mapped to these categories yet.</p>
              )}
              <p className="mt-3 text-xs leading-relaxed text-slate-500">Features, prices and availability can change. Confirm current details with each provider. Some links may earn GeniVexa a commission at no extra cost to you.</p>
            </section>

            <div className="mt-6 rounded-2xl bg-slate-950 p-5 sm:p-6 text-white">
              <h3 className="font-extrabold text-lg">Questions to check before committing</h3>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-200">
                {challenge.evaluate.map(question => <li key={question} className="flex gap-2"><span className="text-emerald-300" aria-hidden="true">✓</span>{question}</li>)}
              </ul>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link to={`/solutions/${challenge.id}`} className="inline-flex justify-center rounded-xl bg-emerald-600 px-5 py-3 font-bold text-white hover:bg-emerald-700">Explore this challenge guide →</Link>
              <Link to="/outils" className="inline-flex justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 font-bold text-slate-800 hover:bg-slate-50">Browse the tool directory</Link>
              <button type="button" onClick={() => setShowPlan(false)} className="inline-flex justify-center rounded-xl border border-slate-300 px-5 py-3 font-bold text-slate-700 hover:bg-white">Edit my answers</button>
            </div>
          </section>
        )}

        <section className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
          <h2 className="font-bold text-slate-900 text-lg mb-2">How to interpret this result</h2>
          <p className="text-sm leading-relaxed text-slate-600">This is a transparent, rules-based guide built from the challenge framework and your selected constraints. It is not an AI diagnosis, a personalised financial quote or a guarantee of results. It does not rank products or claim that listed tools have been tested. Verify current features, prices, data practices and terms with each provider before adopting a solution.</p>
          <p className="text-sm leading-relaxed text-slate-600 mt-3">Some directory links may earn GeniVexa a commission at no extra cost to you. Commercial relationships do not change this guide's advice or evidence labels.</p>
        </section>

        <div className="mt-8 text-center">
          <Link to="/testing-methodology" className="font-bold text-emerald-700 hover:text-emerald-900">Read how GeniVexa evaluates tools and evidence →</Link>
        </div>
      </div>
    </main>
  )
}
