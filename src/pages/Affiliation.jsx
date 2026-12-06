import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function Affiliation() {
  return (
    <>
      <Helmet>
        <title>Affiliation | GeniVexa</title>
        <meta name="description" content="Découvrez comment GeniVexa utilise les liens d'affiliation pour financer son contenu et fournir des recommandations honnêtes." />
      </Helmet>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link to="/" className="text-primary-600 hover:text-primary-700 font-semibold text-sm mb-8 inline-block">
          ← Retour à l'accueil
        </Link>

        <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Politique d'Affiliation</h1>
        <p className="text-gray-500 mb-8">Dernière mise à jour : 6 décembre 2026</p>

        <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
          <p>
            Chez <strong>GeniVexa</strong>, nous croyons en la transparence. Cette page explique comment nous utilisons les liens d'affiliation pour financer notre travail et continuer à vous fournir des contenus gratuits et de qualité.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">1. Qu'est-ce qu'un lien d'affiliation ?</h2>
          <p>
            Un lien d'affiliation est un lien hypertexte qui contient un identifiant unique. Lorsque vous cliquez sur ce lien et effectuez un achat sur le site du marchand, nous percevons une commission de la part de ce marchand.
          </p>
          <p>
            <strong>Important :</strong> cette commission est versée par le marchand et <strong>ne vous coûte absolument rien de plus</strong>. Le prix que vous payez est exactement le même, que vous passiez par notre lien ou non.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">2. Pourquoi nous utilisons des liens d'affiliation ?</h2>
          <p>
            GeniVexa est un site indépendant. Nous ne vendons pas de produits directement. Pour financer la création de nos articles, nos comparatifs, nos tutoriels et nos tests d'outils, nous nous appuyons sur les commissions d'affiliation.
          </p>
          <p>
            Cela nous permet de garder le site <strong>100% gratuit</strong> pour nos lecteurs, tout en continuant à investir du temps dans des contenus de qualité.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">3. Notre engagement envers vous</h2>
          <p>
            Nous nous engageons à :
          </p>
          <ul className="list-disc ml-6 space-y-2">
            <li><strong>Ne recommander que des outils que nous avons testés</strong> ou dont la réputation est solidement établie.</li>
            <li><strong>Rester honnête et transparent</strong> dans nos comparatifs. Nous n'hésitons pas à mentionner les limites ou les inconvénients d'un outil, même si nous en sommes affiliés.</li>
            <li><strong>Identifier clairement les liens d'affiliation</strong> dans nos articles, conformément aux exigences des programmes d'affiliation.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">4. Quels sont les outils dont nous sommes affiliés ?</h2>
          <p>
            Voici une liste (non exhaustive) des outils pour lesquels nous avons un programme d'affiliation :
          </p>
          <ul className="list-disc ml-6 space-y-2">
            <li><strong>Systeme.io</strong> (plateforme tout-en-un : site, emailing, funnels)</li>
            <li><strong>Make</strong> (automatisation)</li>
            <li><strong>Magai</strong> (assistant IA multi-modèles)</li>
            <li><strong>Notta AI</strong> (transcription automatique)</li>
            <li><strong>Jasper AI</strong> (rédaction IA)</li>
            <li><strong>Copy.ai</strong> (rédaction IA)</li>
          </ul>
          <p>
            Cette liste peut évoluer à tout moment. Si vous avez un doute sur un lien spécifique, n'hésitez pas à nous contacter.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">5. Cookies et suivi</h2>
          <p>
            Les programmes d'affiliation utilisent des <strong>cookies de suivi</strong> pour identifier que vous avez cliqué sur notre lien. Ces cookies ont une durée de vie variable (généralement 30 à 90 jours) et sont gérés par les plateformes tierces (Impact, PartnerStack, etc.).
          </p>
          <p>
            Pour en savoir plus sur notre utilisation des cookies, consultez notre <Link to="/politique-de-confidentialite" className="text-primary-600 underline">Politique de Confidentialité</Link>.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">6. Contact</h2>
          <p>
            Si vous avez des questions concernant notre politique d'affiliation, vous pouvez nous contacter à : <strong>genius.biz.company@gmail.com</strong>
          </p>
        </div>
      </article>
    </>
  )
}
