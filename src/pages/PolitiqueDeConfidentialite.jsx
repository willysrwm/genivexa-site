import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function PolitiqueDeConfidentialite() {
  return (
    <>
      <Helmet>
        <title>Politique de Confidentialité | GeniVexa</title>
        <meta name="description" content="Politique de confidentialité de GeniVexa. Découvrez comment nous collectons, utilisons et protégeons vos données personnelles." />
      </Helmet>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link to="/" className="text-primary-600 hover:text-primary-700 font-semibold text-sm mb-8 inline-block">
          ← Retour à l'accueil
        </Link>

        <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Politique de Confidentialité</h1>
        <p className="text-gray-500 mb-8">Dernière mise à jour : 6 décembre 2026</p>

        <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
          <p>
            Chez <strong>GeniVexa</strong>, accessible depuis <a href="https://genivexa.vercel.app" className="text-primary-600 underline">https://genivexa.vercel.app</a>, la confidentialité de nos visiteurs est l'une de nos priorités principales. Ce document décrit les types d'informations que nous collectons, comment nous les utilisons, et les droits dont vous disposez.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">1. Informations que nous collectons</h2>
          
          <h3 className="text-xl font-semibold text-gray-900 mt-6">1.1 Informations fournies volontairement</h3>
          <p>
            Lorsque vous vous inscrivez à notre newsletter via le formulaire présent sur le site, nous collectons :
          </p>
          <ul className="list-disc ml-6 space-y-2">
            <li><strong>Votre prénom</strong> (pour personnaliser nos emails)</li>
            <li><strong>Votre adresse email</strong> (pour vous envoyer nos communications)</li>
          </ul>
          <p>
            Ces informations sont stockées de manière sécurisée sur notre plateforme d'emailing (Brevo).
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mt-6">1.2 Informations collectées automatiquement</h3>
          <p>Lors de votre navigation, nous pouvons collecter automatiquement :</p>
          <ul className="list-disc ml-6 space-y-2">
            <li><strong>Adresse IP</strong> (anonymisée)</li>
            <li><strong>Type de navigateur</strong> et système d'exploitation</li>
            <li><strong>Pages visitées</strong> et temps passé sur le site</li>
            <li><strong>Source de trafic</strong> (moteur de recherche, réseaux sociaux, etc.)</li>
          </ul>
          <p>
            Google Analytics est chargé uniquement après votre accord explicite via le bandeau de préférences. Si vous refusez, cet outil de mesure reste désactivé. Vous pouvez modifier votre choix à tout moment grâce au lien « Préférences cookies » situé en bas de page.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">2. Comment nous utilisons vos informations</h2>
          <p>Nous utilisons vos données pour :</p>
          <ul className="list-disc ml-6 space-y-2">
            <li><strong>Vous envoyer la newsletter</strong> et le guide gratuit promis (si vous êtes inscrit)</li>
            <li><strong>Améliorer notre site</strong> et son contenu</li>
            <li><strong>Répondre à vos questions</strong> (si vous nous contactez)</li>
            <li><strong>Analyser le trafic</strong> pour mieux comprendre nos visiteurs</li>
          </ul>
          <p>
            <strong>Nous ne vendons, n'échangeons, ni ne transférons vos données personnelles à des tiers sans votre consentement</strong>, sauf dans les cas suivants :
          </p>
          <ul className="list-disc ml-6 space-y-2">
            <li><strong>Liens d'affiliation</strong> : lorsque vous cliquez sur un lien d'affiliation et effectuez un achat, l'éditeur tiers peut collecter des données vous concernant (voir section 3).</li>
            <li><strong>Obligations légales</strong> : si la loi nous y oblige.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">3. Liens d'affiliation et cookies tiers</h2>
          <p>
            GeniVexa participe à des programmes d'affiliation. Cela signifie que certains liens sur notre site sont des <strong>liens d'affiliation</strong>. Lorsque vous cliquez sur ces liens et effectuez un achat, nous pouvons percevoir une commission, <strong>sans aucun frais supplémentaire pour vous</strong>.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mt-6">3.1 Cookies d'affiliation</h3>
          <p>
            Les programmes d'affiliation actuellement confirmés (Systeme.io, Make et Notta AI) utilisent des <strong>cookies de suivi</strong> pour identifier que vous avez cliqué sur notre lien. La durée de conservation de ces cookies dépend des conditions propres à chaque programme et est définie par les plateformes tierces.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mt-6">3.2 Gestion des cookies</h3>
          <p>
            Vous pouvez accepter ou refuser les statistiques dans le bandeau affiché lors de votre première visite. Votre choix est conservé dans le stockage local de votre navigateur et peut être modifié à tout moment via le lien « Préférences cookies » en pied de page. Les cookies déposés par des sites tiers après un clic sur leurs liens restent soumis aux politiques de ces sites.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">4. Partage de vos données</h2>
          <p>Nous ne partageons vos données qu'avec :</p>
          <ul className="list-disc ml-6 space-y-2">
            <li><strong>Brevo</strong> (notre plateforme d'emailing) : pour l'envoi de la newsletter et du guide.</li>
            <li><strong>Google Analytics</strong> : pour l'analyse de fréquentation, uniquement après votre consentement.</li>
            <li><strong>Les programmes d'affiliation</strong> : uniquement si vous cliquez sur leurs liens et effectuez un achat.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">5. Sécurité de vos données</h2>
          <p>Nous mettons en œuvre des mesures de sécurité raisonnables pour protéger vos données :</p>
          <ul className="list-disc ml-6 space-y-2">
            <li><strong>Cryptage SSL</strong> (HTTPS) sur l'ensemble du site.</li>
            <li><strong>Stockage par Brevo</strong> : les données transmises sont traitées selon les conditions et mesures de sécurité de ce prestataire.</li>
            <li><strong>Accès restreint</strong> à vos données (uniquement l'administrateur du site).</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">6. Vos droits (RGPD)</h2>
          <p>Si vous résidez dans l'Union Européenne, vous disposez des droits suivants :</p>
          <ul className="list-disc ml-6 space-y-2">
            <li><strong>Droit d'accès</strong> : obtenir une copie de vos données.</li>
            <li><strong>Droit de rectification</strong> : corriger vos données inexactes.</li>
            <li><strong>Droit à l'effacement</strong> : demander la suppression de vos données.</li>
            <li><strong>Droit à la portabilité</strong> : recevoir vos données dans un format lisible.</li>
            <li><strong>Droit d'opposition</strong> : refuser le traitement de vos données.</li>
          </ul>
          <p>
            Pour exercer ces droits, contactez-nous à : <strong>genius.biz.company@gmail.com</strong>
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">7. Conservation de vos données</h2>
          <p>Vos données personnelles sont conservées :</p>
          <ul className="list-disc ml-6 space-y-2">
            <li><strong>Newsletter</strong> : tant que vous êtes abonné (désinscription possible à tout moment).</li>
            <li><strong>Données analytiques</strong> : 14 mois maximum (conformément à la politique de Google Analytics).</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">8. Mineurs</h2>
          <p>
            GeniVexa ne s'adresse pas aux personnes de moins de 16 ans. Nous ne collectons pas sciemment de données personnelles auprès de mineurs. Si vous êtes parent ou tuteur et que vous découvrez que votre enfant nous a fourni des données, contactez-nous.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">9. Modifications de cette politique</h2>
          <p>
            Nous pouvons mettre à jour cette Politique de Confidentialité à tout moment. Les modifications seront publiées sur cette page avec la date de mise à jour.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10">10. Contact</h2>
          <p>Pour toute question concernant cette Politique de Confidentialité, vous pouvez nous contacter :</p>
          <ul className="list-disc ml-6 space-y-2">
            <li><strong>Email</strong> : genius.biz.company@gmail.com</li>
            <li><strong>Site web</strong> : <a href="https://genivexa.vercel.app" className="text-primary-600 underline">https://genivexa.vercel.app</a></li>
          </ul>
        </div>
      </article>
    </>
  )
}
