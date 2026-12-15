import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function MentionsLegales() {
  return (
    <>
      <Helmet>
        <html lang="en" />
        <title>Legal Notice | GeniVexa</title>
        <meta name="description" content="Legal information about the GeniVexa website, its hosting, intellectual property, and affiliate links." />
      </Helmet>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link to="/" className="text-primary-600 hover:text-primary-700 font-semibold text-sm mb-8 inline-block">
          ← Back to home
        </Link>

        <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Legal Notice</h1>
        <p className="text-gray-500 mb-8">Last updated: December 15, 2026</p>

        <div className="rounded-xl border border-amber-300 bg-amber-50 p-5 mb-8 text-amber-950">
          <strong>Provisional publisher information:</strong> GeniVexa is operated by Genius Business Company as an individual entrepreneur / individual business activity in Madagascar. The contact details below are electronic contact channels; they are not a registered or postal street address.
        </div>

        <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 mt-10">1. Website publisher</h2>
          <p>
            The GeniVexa website is published and operated under the trading name <strong>Genius Business Company</strong>, an individual business activity operated by an individual in Madagascar. Genius Business Company is a trading name and is not represented here as a separate incorporated company.<br />
            <strong>Business status:</strong> Individual entrepreneur / individual business activity<br />
            <strong>Data and business contact email:</strong> genius.biz.company@gmail.com<br />
            <strong>WhatsApp contact:</strong> @Genius.Biz<br />
            <strong>Website:</strong> <a href="https://genivexa.vercel.app" className="text-primary-600 underline">https://genivexa.vercel.app</a>
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">2. Hosting</h2>
          <p>
            The website is hosted by:<br />
            <strong>Vercel Inc.</strong><br />
            440 N Barranca Ave #4133<br />
            Covina, CA 91723<br />
            United States<br />
            Website: <a href="https://vercel.com" className="text-primary-600 underline" target="_blank" rel="noopener noreferrer">https://vercel.com</a>
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">3. Intellectual property</h2>
          <p>
            Website materials created for GeniVexa, including text, images, logos, graphics, and videos, are presented as the site's content, except for trademarks, logos, and materials belonging to third parties (including the brands of tools featured on the website). Ownership and usage rights should be assessed for each item where third-party material is involved.
          </p>
          <p>
            You may not reproduce, distribute, modify, publish, or adapt protected website materials without the required permission, except where applicable law allows it.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">4. Affiliate links</h2>
          <p>
            GeniVexa participates in affiliate programs. Some links on this website are affiliate links. If you follow one of these links and complete a qualifying transaction, GeniVexa may receive a commission. This does not add a GeniVexa fee to your purchase.
          </p>
          <p>
            For more information, please read our <Link to="/affiliation" className="text-primary-600 underline">Affiliate Disclosure</Link>.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">5. Disclaimer</h2>
          <p>
            Information published on GeniVexa is provided for general information. We aim to keep it useful and accurate, but features, prices, availability, and third-party terms may change. We cannot guarantee that every item of information will always be complete or up to date.
          </p>
          <p>
            Nothing on this website should be treated as a guarantee of results. Readers should verify important details with the relevant provider before making a decision.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">6. Personal data</h2>
          <p>
            Information about the collection and processing of personal data is provided in our <Link to="/politique-de-confidentialite" className="text-primary-600 underline">Privacy Policy</Link>.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">7. Applicable law</h2>
          <p>
            GeniVexa is operated from Madagascar and is subject to applicable laws of Madagascar. Mandatory rights that apply to visitors under the laws of their country of residence are not excluded.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">8. Contact</h2>
          <p>
            For questions about this legal notice, contact <strong>Genius Business Company</strong> by email at <strong>genius.biz.company@gmail.com</strong> or via WhatsApp at <strong>@Genius.Biz</strong>.
          </p>
        </div>
      </article>
    </>
  )
}
