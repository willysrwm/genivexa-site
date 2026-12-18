import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

const services = [
  { n:'01', slug:'professional-websites', title:'Professional websites & digital experiences', intro:'Create a credible online presence that reflects your organisation and helps visitors take the next step.', examples:['Business and institutional websites','Custom-designed and multilingual websites','E-commerce and product catalogues','Booking, enquiry and lead-generation websites'] },
  { n:'02', slug:'website-renovation', title:'Website & software renovation', intro:'An existing digital product does not always need to be discarded. We can professionally renovate and modernise older websites and tools that look outdated, perform poorly or no longer meet your needs.', examples:['Redesign an outdated website with a more attractive, professional experience','Improve mobile usability, speed, navigation and accessibility','Modernise an existing application or internal tool','Repair, reorganise or extend features where technically feasible'], featured:true },
  { n:'03', slug:'custom-web-applications', title:'Custom web applications & business platforms', intro:'Turn recurring business processes into a tailored digital workspace instead of forcing your team to adapt to unsuitable software.', examples:['Customer, supplier or member portals','Inventory, order and booking management','Project and operations dashboards','Role-based internal applications'] },
  { n:'04', slug:'saas-platforms', title:'SaaS products & subscription platforms', intro:'Move from an idea to a validated product, then grow it in stages. Scope depends on users, data sensitivity, integrations, reliability and expected scale.', examples:['Clickable prototype and proof of concept','MVP with accounts, core workflows and admin area','Professional SaaS with organisations, roles and subscription integrations','Advanced multi-tenant architecture, APIs, monitoring, backups and scaling plans'] },
  { n:'05', slug:'business-automation', title:'Business process automation', intro:'Reduce repetitive work and connect the systems your team already uses.', examples:['Lead capture and follow-up workflows','Form, email and spreadsheet integrations','Order, notification and reporting automation','Approval flows and exception alerts'] },
  { n:'06', slug:'ai-assistants', title:'AI assistants & intelligent workflows', intro:'Use AI where it provides practical value, with human oversight and appropriate data safeguards.', examples:['Website and customer-support assistants','Internal knowledge assistants over approved documents','Document classification and information extraction','AI-assisted content and operational workflows'] },
  { n:'07', slug:'digital-growth', title:'Customer acquisition & digital growth', intro:'Build a clearer path from discovery to enquiry, conversion and customer retention.', examples:['SEO and generative-search visibility foundations','Landing pages and conversion journeys','CRM and newsletter integrations','Content systems and performance measurement'] },
  { n:'08', slug:'research-data-reporting', title:'Research, data & business reporting', intro:'Make information easier to find, understand and use in day-to-day decisions.', examples:['Structured desk research and competitor analysis','Dashboards and recurring reports','Data organisation and workflow documentation','Decision-support tools and knowledge bases'] },
]
const stages = [
  ['Stage 1 · Prototype','Validate the idea, user journey and essential screens before committing to a full build.'],
  ['Stage 2 · MVP','Deliver the smallest useful working product, with core accounts, workflows and an admin view where needed.'],
  ['Stage 3 · Professional SaaS','Add organisation workspaces, permissions, subscription integrations, audit trails and operational safeguards as requirements demand.'],
  ['Stage 4 · Scale & resilience','Plan multi-tenant isolation, APIs, monitoring, backups, performance, incident response and capacity based on measured usage.'],
]
const steps = [
  ['Discover','Understand the problem, users, constraints and desired outcome.'],
  ['Scope','Agree on features, priorities, timeline, budget range and what is out of scope.'],
  ['Design & build','Choose an appropriate approach and develop in reviewable stages.'],
  ['Test & hand over','Check agreed requirements, document the solution and explain ongoing costs and maintenance.'],
]

export default function Services() {
  return (
    <main className="py-12 sm:py-16">
      <Helmet>
        <html lang="en" />
        <title>Custom Digital Services | Websites, SaaS, AI & Automation | GeniVexa</title>
        <meta name="description" content="Explore GeniVexa custom digital services: professional websites, website and software renovation, web applications, SaaS platforms, AI assistants and business automation." />
        <link rel="canonical" href="https://genivexa.vercel.app/services" />
      </Helmet>
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute -right-24 -top-28 h-96 w-96 rounded-full bg-emerald-400/20 blur-3xl" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-emerald-300">GeniVexa · Services & custom solutions</p>
          <h1 className="mt-5 max-w-4xl text-4xl sm:text-6xl font-black leading-tight">Your business has a challenge. <span className="text-emerald-300">Let's build the right solution.</span></h1>
          <p className="mt-6 max-w-3xl text-lg sm:text-xl leading-relaxed text-slate-300">From a professional website renovation to a custom business application or SaaS product, we help turn practical needs into well-scoped digital projects.</p>
          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <a href="mailto:genius.biz.company@gmail.com?subject=GeniVexa%20project%20enquiry" className="inline-flex justify-center rounded-xl bg-emerald-400 px-6 py-3.5 font-extrabold text-slate-950 hover:bg-emerald-300">Discuss a project ↗</a>
            <Link to="/solution-finder" className="inline-flex justify-center rounded-xl border border-white/30 px-6 py-3.5 font-bold text-white hover:bg-white/10">Not sure what you need? Try Solution Finder</Link>
          </div>
          <p className="mt-5 text-sm text-slate-400">Every project starts with discovery and a realistic scope. Features, timelines and scale are confirmed only after assessing the requirements.</p>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mb-10">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">What we can help with</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-black text-slate-950">Eight areas. One starting point: your real need.</h2>
          <p className="mt-4 text-lg text-slate-600">Choose the area closest to your challenge. Projects may combine services, but priorities are defined before a solution is recommended.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {services.map(service => (
            <article key={service.n} className={`relative rounded-2xl border p-6 sm:p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg ${service.featured ? 'border-emerald-400 bg-emerald-50/70 ring-1 ring-emerald-200' : 'border-slate-200 bg-white'}`}>
              {service.featured && <span className="absolute right-5 top-5 rounded-full bg-emerald-700 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">Special focus</span>}
              <span className="text-xs font-black tracking-widest text-emerald-700">{service.n} / 08</span>
              <h3 className="mt-3 text-2xl font-extrabold text-slate-950">{service.title}</h3>
              <p className="mt-3 leading-relaxed text-slate-600">{service.intro}</p>
              <h4 className="mt-5 text-sm font-extrabold uppercase tracking-wide text-slate-800">Examples</h4>
              <ul className="mt-3 space-y-2">{service.examples.map(item => <li key={item} className="flex gap-2 text-sm leading-relaxed text-slate-700"><span className="font-black text-emerald-600" aria-hidden="true">✓</span><span>{item}</span></li>)}</ul>
              <Link to={`/services/${service.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-emerald-800 hover:text-emerald-950 hover:underline">Explore this service <span aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
      </section>
      <section className="border-y border-slate-200 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">SaaS & custom platforms</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black text-slate-950">Start small. Build responsibly. Scale when the evidence supports it.</h2>
            <p className="mt-5 leading-relaxed text-slate-600">A SaaS platform can range from a focused MVP to a mature multi-tenant service. The right level depends on the product, number of organisations and users, data sensitivity, integrations, uptime expectations and operating budget.</p>
            <p className="mt-4 leading-relaxed text-slate-600">We can assess the architecture and define a staged roadmap. Advanced scale, high-availability infrastructure, regulated data or complex compliance may require specialist partners and a separate technical review.</p>
          </div>
          <div className="space-y-4">{stages.map(([title, description]) => <div key={title} className="rounded-xl border border-slate-200 bg-white p-5"><h3 className="font-extrabold text-slate-900">{title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p></div>)}</div>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">A clear project process</p>
        <h2 className="mt-3 text-3xl sm:text-4xl font-black text-slate-950">From first conversation to a defined delivery.</h2>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">{steps.map(([title, description], index) => <div key={title} className="rounded-2xl border border-slate-200 p-5"><span className="text-sm font-black text-emerald-700">0{index+1}</span><h3 className="mt-3 text-xl font-extrabold text-slate-950">{title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p></div>)}</div>
      </section>
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-3xl bg-gradient-to-br from-blue-700 to-emerald-600 px-6 py-12 sm:px-12 text-center text-white">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-100">Have an idea or an outdated tool?</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-black">Tell us what is not working — or what you want to create.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-blue-50">Share the challenge, what you already have and what a better outcome would look like. We can assess whether a new build, a renovation or a simpler approach makes the most sense.</p>
          <a href="mailto:genius.biz.company@gmail.com?subject=GeniVexa%20custom%20solution%20request" className="mt-8 inline-flex rounded-xl bg-white px-6 py-3.5 font-extrabold text-blue-800 hover:bg-blue-50">Start a project conversation ↗</a>
          <p className="mt-4 text-xs text-blue-100">A project enquiry is not a commitment. Scope, feasibility, price and delivery terms are agreed before work begins.</p>
        </div>
      </section>
    </main>
  )
}
