import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function PolitiqueDeConfidentialite() {
  return (
    <>
      <Helmet>
        <html lang="en" />
        <title>Privacy Policy | GeniVexa</title>
        <meta name="description" content="Read the GeniVexa Privacy Policy to learn about website forms, analytics choices, affiliate links, and personal data." />
      </Helmet>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link to="/" className="text-primary-600 hover:text-primary-700 font-semibold text-sm mb-8 inline-block">
          ← Back to home
        </Link>

        <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Privacy Policy</h1>
        <p className="text-gray-500 mb-8">Last updated: December 15, 2026</p>

        <div className="rounded-xl border border-amber-300 bg-amber-50 p-5 mb-8 text-amber-950">
          <strong>Review required before launch:</strong> this page describes the intended data practices based on the website's current configuration. The actual data flows, provider settings, retention periods, international transfers, and applicable legal requirements still need to be checked. This page is not a certification of legal compliance.
        </div>

        <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
          <p>
            GeniVexa, available at <a href="https://genivexa.vercel.app" className="text-primary-600 underline">https://genivexa.vercel.app</a>, is operated under the trading name <strong>Genius Business Company</strong>, an individual business activity in Madagascar.
          </p>
          <p>
            <strong>Data controller:</strong> Genius Business Company (individual entrepreneur / individual business activity).<br />
            <strong>Privacy contact email:</strong> genius.biz.company@gmail.com<br />
            <strong>WhatsApp contact:</strong> @Genius.Biz
          </p>
          <p>
            The email address and WhatsApp account are contact channels, not a registered or postal street address.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">1. Information that may be collected</h2>

          <h3 className="text-xl font-semibold text-gray-900 mt-6">1.1 Information you provide</h3>
          <p>
            If you submit the newsletter form, the form may ask you for:
          </p>
          <ul className="list-disc ml-6 space-y-2">
            <li><strong>Your first name</strong>, if requested by the form.</li>
            <li><strong>Your email address</strong>, so that newsletter communications can be sent.</li>
          </ul>
          <p>
            The form is connected to Brevo. Whether a submission is accepted and stored must be confirmed through the provider's account and form settings; the website interface alone cannot currently verify acceptance.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mt-6">1.2 Information collected through browsing</h3>
          <p>Depending on the services enabled and your choices, technical or usage information may be processed, such as:</p>
          <ul className="list-disc ml-6 space-y-2">
            <li>IP address and approximate technical location.</li>
            <li>Browser type, device information, and operating system.</li>
            <li>Pages viewed and interactions with the website.</li>
            <li>Referring source, such as a search engine or social network.</li>
          </ul>
          <p>
            Google Analytics is configured to load only after an explicit choice to accept analytics in the website's cookie preferences. If analytics are declined, the website is intended to keep Google Analytics disabled. This behavior must be re-tested in the published site and across supported browsers.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">2. How information may be used</h2>
          <p>Information may be used to:</p>
          <ul className="list-disc ml-6 space-y-2">
            <li>Send newsletter messages to people whose subscriptions have been accepted.</li>
            <li>Maintain and improve the website and its content.</li>
            <li>Respond to questions sent to the contact email address.</li>
            <li>Understand website traffic, where analytics have been enabled with consent.</li>
          </ul>
          <p>
            We do not intend to sell personal information. Information may be processed by service providers when needed to operate the website and its features, or disclosed where required by law.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">3. Affiliate links and third-party tracking</h2>
          <p>
            GeniVexa participates in affiliate programs. Some links are affiliate links. If you follow one and complete a qualifying purchase or subscription, GeniVexa may receive a commission at no additional GeniVexa charge to you.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mt-6">3.1 Affiliate tracking</h3>
          <p>
            Affiliate providers may use cookies or other tracking technologies to attribute referrals and qualifying transactions. The technologies used, their duration, and the information processed are governed by the relevant third-party providers and their policies.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mt-6">3.2 Cookie preferences</h3>
          <p>
            The website currently offers an option to accept or refuse analytics in its cookie preference interface. The choice is stored in your browser's local storage and can be changed through the Cookie Preferences link in the footer. This local preference mechanism does not control cookies or tracking technologies set by third-party websites after you leave GeniVexa.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">4. Service providers and data sharing</h2>
          <p>Depending on the features you use and the settings enabled, relevant providers may process information, including:</p>
          <ul className="list-disc ml-6 space-y-2">
            <li><strong>Brevo</strong>, for newsletter form processing and email delivery.</li>
            <li><strong>Google Analytics</strong>, for website analytics if you have accepted analytics cookies and the service is enabled.</li>
            <li><strong>Affiliate providers</strong>, when you follow affiliate links and interact with their websites.</li>
            <li><strong>Website hosting and infrastructure providers</strong>, to deliver and secure the website.</li>
          </ul>
          <p>
            Please consult the relevant providers' privacy notices for details about their processing, locations, and retention practices.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">5. Data security</h2>
          <p>
            The website is delivered over HTTPS. We aim to use reasonable technical and organizational measures to protect information. No method of transmission or storage can be guaranteed to be completely secure.
          </p>
          <p>
            Information submitted through third-party services is also subject to those providers' security practices and terms.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">6. Your privacy rights</h2>
          <p>
            Depending on where you live and which laws apply, you may have rights to request access to, correction of, deletion of, or a copy of your personal information, or to object to or restrict certain processing.
          </p>
          <p>
            To make a privacy request, contact the data controller, Genius Business Company, at <strong>genius.biz.company@gmail.com</strong> or via WhatsApp at <strong>@Genius.Biz</strong>. We may need to verify your request and identity before responding.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">7. Data retention</h2>
          <p>
            Personal information should be kept only for as long as needed for the purposes for which it was collected, subject to applicable legal and operational requirements. Exact retention periods for newsletter records, analytics, and provider logs must be confirmed in the relevant account settings and provider agreements.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">8. Children</h2>
          <p>
            GeniVexa is not intended for children under the age of 16, and we do not knowingly seek to collect their personal information. If you believe a child has submitted personal information, please contact us so the matter can be reviewed.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">9. Changes to this policy</h2>
          <p>
            This policy may be updated as the website, its services, or applicable requirements change. Any revised version will be published on this page with an updated date.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">10. Contact</h2>
          <p>If you have a question about this policy or a privacy request, contact:</p>
          <ul className="list-disc ml-6 space-y-2">
            <li><strong>Email:</strong> genius.biz.company@gmail.com</li>
            <li><strong>WhatsApp:</strong> @Genius.Biz</li>
            <li><strong>Website:</strong> <a href="https://genivexa.vercel.app" className="text-primary-600 underline">https://genivexa.vercel.app</a></li>
          </ul>
        </div>
      </article>
    </>
  )
}
