import { Helmet } from 'react-helmet-async'
export default function About() {
  return (
    <div className="py-12">
      <Helmet>
        <title>À propos de GeniVexa | Notre mission</title>
        <meta name="description" content="Découvrez GeniVexa, un guide indépendant dédié aux outils d'intelligence artificielle, à la productivité et à l'automatisation." />
      </Helmet>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
          À propos de GeniVexa
        </h1>

        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 text-lg mb-6">
            <strong>GeniVexa</strong> est votre guide de confiance pour naviguer dans l'univers des outils d'intelligence artificielle et de l'automatisation.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Notre mission</h2>
          <p className="text-gray-600 mb-6">
            Nous sélectionnons et présentons des outils d'intelligence artificielle et d'automatisation pour vous aider à mieux comprendre leurs usages, comparer les solutions et repérer celles qui correspondent à vos besoins. Notre objectif : vous faire gagner du temps dans vos recherches et vos choix.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Notre approche</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
            <li>Présentation claire des usages et fonctionnalités annoncés</li>
            <li>Comparatifs honnêtes et transparents</li>
            <li>Guides pratiques adaptés aux débutants comme aux experts</li>
            <li>Vérification et actualisation des informations lorsque des changements sont identifiés</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Transparence sur l'affiliation</h2>
          <p className="text-gray-600 mb-6">
            Certains liens présents sur GeniVexa sont des liens d'affiliation. Cela signifie que si vous souscrivez à un outil via ces liens, nous pouvons percevoir une commission. <strong>Cela ne change rien au prix que vous payez</strong> et nous permet de continuer à produire du contenu gratuit et de qualité.
          </p>

          <div className="bg-primary-50 rounded-xl p-6 mt-8">
            <h3 className="font-bold text-gray-900 mb-2">💡 Une question ?</h3>
            <p className="text-gray-600">
              N'hésitez pas à nous contacter pour toute suggestion ou question.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
