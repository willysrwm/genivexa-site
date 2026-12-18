import { Link, useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

const serviceDetails = {
  'professional-websites': {
    title: 'Professional websites & digital experiences',
    summary: 'Build a clear, credible online presence that helps the right visitors understand your offer and take the next step.',
    outcomes: ['A structure organised around visitor needs and business goals', 'Responsive layouts for phones, tablets and desktops', 'Clear service, product and contact journeys', 'Search-friendly page structure and accessible content'],
    scope: ['Business and institutional websites', 'Landing pages and lead-generation journeys', 'Multilingual websites and product catalogues', 'Booking, enquiry and content-management features'],
    scenario: 'A small consultancy needs to replace a confusing one-page site with a structured website explaining its services, answering common questions and making enquiries easier. The first scope could focus on the core pages and a simple contact journey.',
    questions: ['Who is the primary audience?', 'What should a visitor understand or do?', 'Which content, languages and integrations are essential?'],
    caveat: 'E-commerce payments, booking providers, multilingual workflows and content migration are scoped according to the selected platforms and their costs.'
  },
  'website-renovation': {
    title: 'Website & software renovation',
    summary: 'Improve an existing website or digital tool before deciding whether a complete rebuild is necessary.',
    outcomes: ['A review of the current experience and technical constraints', 'A prioritised renovation plan instead of an automatic full rebuild', 'Improvements to usability, mobile layout and information structure', 'A clearer view of what can be repaired, retained or replaced'],
    scope: ['Visual redesign and navigation improvements', 'Mobile usability, accessibility and performance review', 'Content and page-structure modernisation', 'Feature repair or extension where the existing architecture allows it'],
    scenario: 'A business already has a website, but visitors struggle to find key information on mobile. A sensible first phase could audit the main journeys, simplify navigation and modernise the highest-impact pages while preserving useful existing content.',
    questions: ['What currently works and must be preserved?', 'Which problems affect visitors or staff most?', 'Do you control the domain, hosting and source code?'],
    caveat: 'The feasibility of repairs depends on source-code access, platform age, hosting constraints, third-party licences and the condition of the existing system.'
  },
  'custom-web-applications': {
    title: 'Custom web applications & business platforms',
    summary: 'Turn a recurring operational process into a focused digital workspace shaped around the way your organisation works.',
    outcomes: ['A documented workflow and user-role model', 'A prioritised feature set based on real tasks', 'A staged implementation plan', 'A test and handover checklist for the agreed scope'],
    scope: ['Customer, supplier or member portals', 'Inventory, order and booking workflows', 'Internal dashboards and task management', 'Role-based applications and reporting views'],
    scenario: 'A small distributor tracks orders across spreadsheets and messages. A first application phase might centralise order status and provide a simple internal dashboard before adding customer accounts or integrations.',
    questions: ['Which process causes the most friction today?', 'Who needs access and what should each role do?', 'What data must be imported or connected?'],
    caveat: 'Sensitive data, payment processing, complex integrations and high-availability requirements need additional architecture and security review before commitment.'
  },
  'saas-platforms': {
    title: 'SaaS products & subscription platforms',
    summary: 'Move from a product idea to a validated prototype or minimum viable product, then plan further stages based on evidence.',
    outcomes: ['A clearer product hypothesis and target-user definition', 'A realistic prototype or MVP boundary', 'A staged architecture and delivery roadmap', 'Visibility into hosting, support and third-party operating costs'],
    scope: ['Clickable prototype and proof of concept', 'MVP with accounts and core workflows', 'Organisation workspaces and role permissions', 'Subscription integrations, monitoring and scaling plans'],
    scenario: 'A founder has an idea for a subscription platform but has not validated demand. A prototype that demonstrates the core user journey may be a more responsible first investment than building a large platform immediately.',
    questions: ['Which user problem is the product solving?', 'What is the smallest useful paid or testable version?', 'What data, uptime and subscription requirements apply?'],
    caveat: 'Advanced multi-tenant isolation, regulated data, high availability, compliance and large-scale infrastructure may require specialist partners and independent review.'
  },
  'business-automation': {
    title: 'Business process automation',
    summary: 'Connect routine tasks and existing tools so information moves with fewer manual hand-offs.',
    outcomes: ['A map of the current process and its exceptions', 'A shortlist of automations with measurable purpose', 'A documented workflow and failure-handling approach', 'A plan for monitoring and maintaining integrations'],
    scope: ['Lead capture and follow-up workflows', 'Form, email and spreadsheet integrations', 'Order notifications and recurring reports', 'Approvals, reminders and exception alerts'],
    scenario: 'A service business copies enquiry details from a form into a spreadsheet and then sends a manual acknowledgement. A first automation could capture the enquiry, notify the right person and create a follow-up task, with a human still reviewing the request.',
    questions: ['Which repetitive task consumes time each week?', 'Which applications are already in use?', 'What should happen when an integration fails or data is incomplete?'],
    caveat: 'Automation depends on available APIs, plan limits, provider permissions and data quality. Third-party subscription fees may apply.'
  },
  'ai-assistants': {
    title: 'AI assistants & intelligent workflows',
    summary: 'Apply AI to a well-defined task, with approved knowledge sources, human oversight and clear boundaries.',
    outcomes: ['A specific assistant role and escalation rules', 'A curated and permission-appropriate knowledge source', 'A test plan covering accuracy and failure cases', 'A deployment and human-review approach'],
    scope: ['Website and customer-support assistants', 'Internal knowledge assistants over approved documents', 'Document classification and information extraction', 'AI-assisted content and operational workflows'],
    scenario: 'A team receives the same basic service questions repeatedly. A limited assistant could answer from an approved FAQ and route uncertain or sensitive questions to a human rather than improvising.',
    questions: ['Which task should the assistant handle—and which should it refuse?', 'What information is approved for it to use?', 'Who reviews answers and handles escalations?'],
    caveat: 'AI output can be inaccurate. High-impact decisions, confidential information and regulated use cases require additional safeguards and may be unsuitable for automation.'
  },
  'digital-growth': {
    title: 'Customer acquisition & digital growth',
    summary: 'Make the path from discovery to enquiry easier to understand, measure and improve.',
    outcomes: ['A review of the current visitor-to-enquiry journey', 'A prioritised set of content and conversion improvements', 'Clearer landing-page messaging and calls to action', 'A measurement plan based on available analytics'],
    scope: ['Technical and on-page SEO foundations', 'Content structure for search and answer engines', 'Landing pages and enquiry journeys', 'CRM, newsletter and analytics integrations'],
    scenario: 'A business receives website visits but few enquiries. A first phase could review the landing page, clarify the offer, improve calls to action and check whether enquiry tracking works before increasing promotion.',
    questions: ['Which audience and service should be prioritised?', 'What traffic and conversion data already exists?', 'How are enquiries currently handled and followed up?'],
    caveat: 'Search visibility, rankings, leads and revenue cannot be guaranteed. Results depend on competition, offer quality, implementation and sustained measurement.'
  },
  'research-data-reporting': {
    title: 'Research, data & business reporting',
    summary: 'Organise information into concise research and reporting that supports better-informed decisions.',
    outcomes: ['A defined research question or reporting need', 'A transparent source and evidence trail', 'A structured summary of findings and limitations', 'A practical format for decisions or recurring updates'],
    scope: ['Structured desk research and competitor analysis', 'Dashboards and recurring reports', 'Data organisation and workflow documentation', 'Decision-support tools and knowledge bases'],
    scenario: 'A small organisation needs to compare several software options. A structured review could define decision criteria, check primary sources, document trade-offs and present a shortlist without pretending that every product was hands-on tested.',
    questions: ['What decision should the research support?', 'Which sources or datasets are available?', 'How current, detailed and repeatable must the output be?'],
    caveat: 'Research quality depends on source availability and data quality. Findings will distinguish verified facts, estimates and points that remain uncertain.'
  }
}

export default function ServiceDetail() {
  const { serviceSlug } = useParams()
  const service = serviceDetails[serviceSlug]

  if (!service) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-3xl font-black text-slate-950">Service not found</h1>
        <p className="mt-3 text-slate-600">The service page may have moved. Browse the complete service overview instead.</p>
        <Link to="/services" className="mt-6 inline-flex font-bold text-emerald-700 hover:underline">View all services →</Link>
      </main>
    )
  }

  const subject = encodeURIComponent('GeniVexa project enquiry: ' + service.title)
  const body = encodeURIComponent('Hello GeniVexa,\n\nI would like to discuss this service: ' + service.title + '.\n\nMy current situation:\n\nWhat I would like to achieve:\n\nBudget or timeline (if known):\n\nThank you.')

  return (
    <main className="pb-16">
      <Helmet>
        <html lang="en" />
        <title>{service.title} | GeniVexa Custom Digital Services</title>
        <meta name="description" content={service.summary} />
        <link rel="canonical" href={'https://genivexa.vercel.app/services/' + serviceSlug} />
      </Helmet>
      <section className="bg-slate-950 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-300">
            <Link to="/services" className="hover:text-white">Services</Link><span className="mx-2">/</span><span aria-current="page">{service.title}</span>
          </nav>
          <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-emerald-300">GeniVexa · Custom solutions</p>
          <h1 className="mt-4 max-w-4xl text-4xl sm:text-5xl font-black leading-tight">{service.title}</h1>
          <p className="mt-6 max-w-3xl text-lg sm:text-xl leading-relaxed text-slate-300">{service.summary}</p>
          <a href={'mailto:genius.biz.company@gmail.com?subject=' + subject + '&body=' + body} className="mt-8 inline-flex rounded-xl bg-emerald-400 px-6 py-3.5 font-extrabold text-slate-950 hover:bg-emerald-300">Discuss this service ↗</a>
          <p className="mt-4 text-sm text-slate-400">No commitment is created by an enquiry. Scope, feasibility, price and terms are agreed before work begins.</p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 py-14">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">Potential outcomes</p>
            <h2 className="mt-3 text-3xl font-black text-slate-950">What a well-scoped project can clarify</h2>
            <ul className="mt-6 space-y-3">{service.outcomes.map(item => <li key={item} className="flex gap-3 text-slate-700"><span className="font-black text-emerald-600" aria-hidden="true">✓</span><span>{item}</span></li>)}</ul>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">Possible scope</p>
            <h2 className="mt-3 text-2xl font-black text-slate-950">Examples of work to assess</h2>
            <ul className="mt-5 space-y-3">{service.scope.map(item => <li key={item} className="border-b border-slate-200 pb-3 text-slate-700 last:border-0">{item}</li>)}</ul>
          </div>
        </section>

        <section className="border-y border-slate-200 py-12">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">Illustrative scenario</p>
          <h2 className="mt-3 text-3xl font-black text-slate-950">What a first project might look like</h2>
          <p className="mt-5 max-w-4xl text-lg leading-relaxed text-slate-700">{service.scenario}</p>
          <p className="mt-4 text-sm font-semibold text-slate-500">This is a hypothetical example to explain the service, not a client case study or a claim of completed work.</p>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 py-14">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">Before recommending an approach</p>
            <h2 className="mt-3 text-3xl font-black text-slate-950">A few useful questions</h2>
            <ul className="mt-6 space-y-3">{service.questions.map(item => <li key={item} className="rounded-xl bg-slate-50 p-4 text-slate-700">{item}</li>)}</ul>
          </div>
          <aside className="rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:p-8">
            <h2 className="text-xl font-extrabold text-slate-950">Scope and limitations</h2>
            <p className="mt-3 leading-relaxed text-slate-700">{service.caveat}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">The recommended solution should fit the actual need, available resources and acceptable operating costs—not simply use the most complex technology.</p>
          </aside>
        </section>

        <section className="rounded-3xl bg-gradient-to-br from-blue-800 to-emerald-700 px-6 py-10 sm:px-10 text-white">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-100">Take the next step</p>
          <h2 className="mt-3 text-3xl font-black">Start with the problem, not a preselected tool.</h2>
          <p className="mt-4 max-w-2xl text-blue-50">Use the email draft to describe your situation and desired outcome. We can then assess whether this service is appropriate, what information is needed and what a realistic first phase could include.</p>
          <a href={'mailto:genius.biz.company@gmail.com?subject=' + subject + '&body=' + body} className="mt-7 inline-flex rounded-xl bg-white px-6 py-3.5 font-extrabold text-blue-900 hover:bg-blue-50">Prepare a project enquiry ↗</a>
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-blue-100"><Link to="/solution-finder" className="underline underline-offset-4 hover:text-white">Try Solution Finder</Link><Link to="/services" className="underline underline-offset-4 hover:text-white">Explore all services</Link></div>
        </section>
      </div>
    </main>
  )
}
