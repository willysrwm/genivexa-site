import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

const stages = [
  {
    number: '01',
    title: 'Understand the real problem',
    detail: 'Define the user, the task, the desired outcome, constraints, budget and what success would look like.',
  },
  {
    number: '02',
    title: 'Research credible options',
    detail: 'Identify relevant providers and compare official documentation, current plans, terms, support and known limitations.',
  },
  {
    number: '03',
    title: 'Evaluate before testing',
    detail: 'Check suitability, usability, integrations, accessibility, privacy information and the total cost for the intended use case.',
  },
  {
    number: '04',
    title: 'Run a reproducible practical test',
    detail: 'Use a defined scenario and record the account or plan used, test date, environment, steps, observations and any failures.',
  },
  {
    number: '05',
    title: 'Compare evidence and trade-offs',
    detail: 'Compare outcomes against the same requirements. Record strengths, weaknesses, uncertainty and who may not benefit.',
  },
  {
    number: '06',
    title: 'Recommend with context',
    detail: 'Explain which option fits which situation, what it costs, what compromises it involves and what alternatives remain.',
  },
  {
    number: '07',
    title: 'Recheck over time',
    detail: 'Revisit important claims when providers change features, prices, plans, terms or product behaviour.',
  },
]

const evidenceLevels = [
  {
    name: 'Listed',
    description: 'The product or service has been identified and recorded. This is discovery, not an endorsement.',
    requirement: 'A traceable provider source and a clear reason it may be relevant.',
  },
  {
    name: 'Evaluated',
    description: 'Relevant documentation and commercial details have been reviewed for a stated use case.',
    requirement: 'Review date, sources checked, scope, key limitations and unresolved questions.',
  },
  {
    name: 'Tested',
    description: 'A practical test has been performed. The result applies only to the recorded conditions.',
    requirement: 'Test scenario, date, plan or version, environment, steps, observations, evidence and limitations.',
  },
  {
    name: 'Validated',
    description: 'Test results have been checked against explicit success criteria for a defined use case.',
    requirement: 'Predefined success criteria, measured outcome, repeatability notes and remaining risks.',
  },
]

const testRecord = [
  ['Product and provider', 'Exact product name, provider and official URL.'],
  ['Test date and version', 'Date, product version or plan, and any relevant release details.'],
  ['Use case and objective', 'Who is testing, what task is being solved and what success means.'],
  ['Environment', 'Device, operating system, browser, integrations and account/plan type where relevant.'],
  ['Method', 'Reproducible steps, inputs, settings and number of attempts.'],
  ['Observed results', 'What worked, what failed, measured time or output quality where meaningful.'],
  ['Cost and constraints', 'Actual plan cost, usage limits, setup effort and hidden or variable costs.'],
  ['Privacy and security review', 'What the provider publicly documents; unresolved questions are stated, not guessed.'],
  ['Limitations and evidence', 'Screenshots or other records where appropriate, caveats and known gaps.'],
  ['Reviewer and next review', 'Reviewer, review date and a reason or date for re-testing.'],
]

export default function TestingMethodology() {
  return (
    <main className="py-12">
      <Helmet>
        <html lang="en" />
        <title>Testing Methodology & Evidence Standard | GeniVexa</title>
        <meta name="description" content="How GeniVexa researches, evaluates and practically tests digital tools before making evidence-based recommendations." />
      </Helmet>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl mb-12">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-700 mb-3">How we work</p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-5">A recommendation should be earned, not advertised.</h1>
          <p className="text-lg text-gray-600">
            GeniVexa aims to help people solve real problems, not simply send them to a list of products. Our recommendations should be grounded in transparent research, practical checks and clearly stated limits.
          </p>
        </header>

        <section aria-labelledby="process-heading" className="mb-12">
          <h2 id="process-heading" className="text-2xl font-bold text-gray-900 mb-6">Our seven-step process</h2>
          <ol className="space-y-4">
            {stages.map(stage => (
              <li key={stage.number} className="flex gap-4 rounded-xl border border-gray-200 bg-white p-5">
                <span className="shrink-0 text-sm font-extrabold text-emerald-700 bg-emerald-50 rounded-lg px-3 py-2 h-fit">{stage.number}</span>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{stage.title}</h3>
                  <p className="text-sm text-gray-600">{stage.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="levels-heading" className="mb-12">
          <h2 id="levels-heading" className="text-2xl font-bold text-gray-900 mb-3">Four evidence levels</h2>
          <p className="text-gray-600 mb-6">These labels describe the evidence available for a specific product and use case. They are not popularity badges or universal quality scores.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {evidenceLevels.map((level, index) => (
              <article key={level.name} className="rounded-xl border border-gray-200 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">Level {index + 1}</p>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{level.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{level.description}</p>
                <p className="text-xs text-gray-500"><strong>Minimum record:</strong> {level.requirement}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="record-heading" className="mb-12">
          <h2 id="record-heading" className="text-2xl font-bold text-gray-900 mb-3">What a real test record contains</h2>
          <p className="text-gray-600 mb-5">A “Tested” label must be supported by a record that another reviewer can understand and, where practical, reproduce.</p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-700">
                <tr><th scope="col" className="p-3 font-semibold">Field</th><th scope="col" className="p-3 font-semibold">What we record</th></tr>
              </thead>
              <tbody>
                {testRecord.map(([field, detail]) => (
                  <tr key={field} className="border-t border-gray-100 align-top">
                    <th scope="row" className="p-3 font-semibold text-gray-900 whitespace-nowrap">{field}</th>
                    <td className="p-3 text-gray-600">{detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="fairness-heading" className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-6 mb-10">
          <h2 id="fairness-heading" className="text-xl font-bold text-gray-900 mb-3">Independence, transparency and limitations</h2>
          <ul className="space-y-2 text-sm text-gray-700 list-disc pl-5">
            <li>Affiliate commissions do not buy a better evidence label or a place in a shortlist.</li>
            <li>We disclose commercial links and distinguish them from independent evaluation.</li>
            <li>Prices, features, availability and provider policies can change; we date important checks.</li>
            <li>We do not infer privacy or security guarantees from marketing language. Unknowns remain unknown until verified.</li>
            <li>A positive test is not a guarantee that a product will work for every person, workflow or environment.</li>
            <li>Where evidence is missing, we say so. We do not invent test results, scores, screenshots or reviewer credentials.</li>
          </ul>
        </section>

        <aside className="rounded-xl bg-gray-50 border border-gray-200 p-5 sm:p-6 mb-10">
          <h2 className="font-bold text-gray-900 mb-2">Current publication status</h2>
          <p className="text-sm text-gray-600">
            The tools currently shown in GeniVexa's directory are discovery matches. Independent practical test records have not yet been published for those listings. They must not be interpreted as tested or validated recommendations. We will update each product's evidence label only when its supporting record exists.
          </p>
        </aside>

        <div className="flex flex-wrap gap-4">
          <Link to="/solution-finder" className="inline-flex items-center rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800">Explore the Solution Finder</Link>
          <Link to="/outils" className="inline-flex items-center rounded-lg border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50">Browse the directory</Link>
        </div>
      </div>
    </main>
  )
}
