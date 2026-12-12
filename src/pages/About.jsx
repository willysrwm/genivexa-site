import { Helmet } from 'react-helmet-async'

export default function About() {
  return (
    <div className="py-12">
      <Helmet>
        <html lang="en" />
        <title>About GeniVexa | Your Challenges. Our Solutions.</title>
        <meta name="description" content="Learn about GeniVexa's problem-first approach to researching practical technology and automation solutions for businesses." />
      </Helmet>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">About GeniVexa</h1>

        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 text-lg mb-6">
            <strong>GeniVexa</strong> starts with your challenge—not with a product we want to sell. We research practical ways to solve real problems for freelancers, entrepreneurs, and small businesses.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Our mission</h2>
          <p className="text-gray-600 mb-6">
            We help people understand their options, compare possible solutions, and identify approaches that fit their goals, budget, and level of experience. AI and automation are important starting points, but our focus is the problem to be solved—not a particular technology.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">How we work</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
            <li>Start by understanding the user's needs and constraints.</li>
            <li>Research relevant options and explain their trade-offs.</li>
            <li>Be transparent about features, pricing, limitations, and affiliate relationships.</li>
            <li>Distinguish independently verified testing from information based on provider documentation.</li>
            <li>Update recommendations when meaningful changes are identified.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Affiliate transparency</h2>
          <p className="text-gray-600 mb-6">
            Some links on GeniVexa are affiliate links. If you purchase or subscribe through one of these links, we may earn a commission at no additional cost to you. This does not determine which solution is right for you: recommendations should be guided by your needs, budget, and the available evidence.
          </p>

          <div className="bg-primary-50 rounded-xl p-6 mt-8">
            <h3 className="font-bold text-gray-900 mb-2">Have a question?</h3>
            <p className="text-gray-600">Contact us with a question, suggestion, or challenge you'd like us to investigate.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
