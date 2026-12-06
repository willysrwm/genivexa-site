import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function MentionsLegales() {
  return (
    <>
      <Helmet>
        <title>Mentions Légales | GeniVexa</title>
        <meta name="description" content="Mentions légales de GeniVexa. Informations sur l'éditeur du site, l'hébergement et la propriété intellectuelle." />
      </Helmet>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link to="/" className="text-primary-600 hover:text-primary-700 font-semibold text-sm mb-8 inline-block">
          ← Retour à l'accueil
        </Link>

        <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Mentions Légales</h1>
        <p className="text-gray-500 mb-8">Dernière mise à jour : 6 décembre 2026</p>

        <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 mt-10">1. Éditeur du site</h2>
          <p>
            Le site <strong>GeniVexa</strong> est édité par :<br />
            <strong>Nom / Pseudonyme :</strong> Willys (GeniVexa)<br />
            <strong>Statut :</strong> Entrepreneur individuel / Freelance<br />
            <strong>Email :</strong> contact@genivexa.com<br />
            <strong>Site web :</strong> <a href="https://genivexa.vercel.app" className="text-primary-600 underline">https://genivexa.vercel.app</a>
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">2. Hébergement</h2>
          <p>
            Le site est hébergé par :<br />
            <strong>Vercel Inc.</strong><br />
            440 N Barranca Ave #4133<br />
            Covina, CA 91723<br />
            États-Unis<br />
            Site web : <a href="https://vercel.com" className="text-primary-600 underline" target="_blank" rel="noopener noreferrer">https://vercel.com</a>
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">3. Propriété intellectuelle</h2>
          <p>
            L'ensemble du contenu du site GeniVexa (textes, images, logos, graphismes, vidéos, etc.) est la propriété exclusive de son éditeur, à l'exception des marques, logos et contenus appartenant à des tiers (notamment les logos des outils d'IA présentés sur le site).
          </p>
          <p>
            Toute reproduction, représentation, modification, publication ou adaptation de tout ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite, sauf autorisation écrite préalable de l'éditeur.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">4. Liens d'affiliation</h2>
          <p>
            GeniVexa participe à des programmes d'affiliation. Certains liens présents sur le site sont des liens d'affiliation. Cela signifie que si vous cliquez sur ces liens et effectuez un achat, nous pouvons percevoir une commission, sans aucun frais supplémentaire pour vous.
          </p>
          <p>
            Pour plus d'informations, consultez notre <Link to="/affiliation" className="text-primary-600 underline">page dédiée à l'affiliation</Link>.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">5. Responsabilité</h2>
          <p>
            Les informations et contenus publiés sur GeniVexa sont fournis à titre indicatif. L'éditeur s'efforce de fournir des informations aussi précises que possible, mais ne peut garantir l'exactitude, la complétude ou l'actualité des informations diffusées.
          </p>
          <p>
            L'éditeur ne saurait être tenu responsable des dommages directs ou indirects résultant de l'utilisation du site ou des informations qu'il contient.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">6. Données personnelles</h2>
          <p>
            La collecte et le traitement de vos données personnelles sont régis par notre <Link to="/politique-de-confidentialite" className="text-primary-600 underline">Politique de Confidentialité</Link>.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">7. Droit applicable</h2>
          <p>
            Les présentes mentions légales sont soumises au droit applicable à Madagascar. Tout litige relatif à l'utilisation du site GeniVexa sera soumis à la compétence des tribunaux compétents.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">8. Contact</h2>
          <p>
            Pour toute question relative aux mentions légales, vous pouvez nous contacter à : <strong>contact@genivexa.com</strong>
          </p>
        </div>
      </article>
    </>
  )
}
