import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function Affiliation() {
  return (
    <>
      <Helmet>
        <html lang="en" />
        <title>Affiliate Disclosure | GeniVexa</title>
        <meta name="description" content="Learn how GeniVexa uses affiliate links, how commissions work, and which partnerships are currently confirmed." />
      </Helmet>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link to="/" className="text-primary-600 hover:text-primary-700 font-semibold text-sm mb-8 inline-block">
          ← Back to home
        </Link>

        <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Affiliate Disclosure</h1>
        <p className="text-gray-500 mb-8">Last updated: December 6, 2026</p>

        <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
          <p>
            At <strong>GeniVexa</strong>, we believe in transparency. This page explains how affiliate links help support our work and the free content we publish.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">1. What is an affiliate link?</h2>
          <p>
            An affiliate link contains a unique tracking identifier. If you follow one of these links and make a qualifying purchase or subscription, the merchant or affiliate program may pay us a commission.
          </p>
          <p>
            <strong>Important:</strong> where a commission is paid, it is paid by the merchant or affiliate program. It does not add a fee to your purchase through GeniVexa. The merchant's own pricing and terms still apply.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">2. Why do we use affiliate links?</h2>
          <p>
            Affiliate commissions can help support the research, comparisons, tutorials, and other resources published on GeniVexa. We do not currently sell our own products directly through this website.
          </p>
          <p>
            Our aim is to keep useful resources accessible while making the way this website is funded clear to readers.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">3. Our commitment to readers</h2>
          <p>We aim to:</p>
          <ul className="list-disc ml-6 space-y-2">
            <li><strong>Present tools carefully</strong>, distinguishing verified information, comparisons, and available user experiences.</li>
            <li><strong>Be honest about trade-offs</strong>, including limitations and disadvantages, even when a product has an affiliate relationship with us.</li>
            <li><strong>Identify affiliate links clearly</strong> so readers can recognize when a link may generate a commission.</li>
            <li><strong>Put the problem first</strong>: a commercial relationship should not replace an assessment of a solution's suitability for the reader's needs.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">4. Our currently confirmed affiliate partners</h2>
          <p>As of the date shown above, our confirmed affiliate partnerships include:</p>
          <ul className="list-disc ml-6 space-y-2">
            <li><strong>Systeme.io</strong> (an all-in-one platform for websites, email marketing, and sales funnels)</li>
            <li><strong>Make</strong> (workflow automation)</li>
            <li><strong>Notta AI</strong> (meeting and audio transcription)</li>
          </ul>
          <p>
            We may apply to other affiliate programs. Links to tools not listed above are links to their official websites and should not be interpreted as confirmed affiliate partnerships.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">5. Cookies and tracking</h2>
          <p>
            Affiliate programs may use tracking technologies to attribute a visit or qualifying transaction to a referral. Their use, duration, and handling are governed by the relevant third-party program and its policies.
          </p>
          <p>
            For more information about the website's cookie and analytics choices, please read our <Link to="/politique-de-confidentialite" className="text-primary-600 underline">Privacy Policy</Link>.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">6. Contact</h2>
          <p>
            If you have questions about this disclosure, contact us at: <strong>genius.biz.company@gmail.com</strong>
          </p>
        </div>
      </article>
    </>
  )
}
