import { toolTranslations } from '../data/toolTranslations'

const categoryLabels = {
  'Code & Développement': 'Code & development',
  'Design & Image': 'Design & images',
  'Vidéo & Audio': 'Video & audio',
  'Chatbots & Assistants': 'AI assistants',
  'Marketing & Vente': 'Marketing & sales',
  'Rédaction IA': 'AI writing',
  Productivité: 'Productivity',
  'SEO & Contenu': 'SEO & content',
  Automatisation: 'Automation',
  'Finance & Compta': 'Finance & accounting',
  Éducation: 'Learning',
}

export default function ToolCard({ tool }) {
  const translation = toolTranslations[tool.id]
  const description = translation?.[0] || tool.description
  const features = translation?.[1] || tool.features

  return (
    <article className="card-tools group">
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
          <span className="text-2xl" aria-hidden="true">{tool.icon}</span>
        </div>
        <span className="text-xs font-semibold text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
          {categoryLabels[tool.category] || tool.category}
        </span>
      </div>

      <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">{tool.name}</h3>
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{description}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {features.slice(0, 3).map(feature => (
          <span key={feature} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">{feature}</span>
        ))}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <span className="text-sm font-semibold text-primary-600">{tool.pricing}</span>
        <div className="flex flex-col items-end gap-1">
          {tool.isAffiliate && <span className="text-[11px] text-gray-500">Affiliate link</span>}
          <a
            href={tool.affiliateLink}
            target="_blank"
            rel={tool.isAffiliate ? 'noopener noreferrer sponsored' : 'noopener noreferrer'}
            className="text-sm font-semibold text-white bg-primary-500 hover:bg-primary-600 px-4 py-2 rounded-lg transition-colors"
          >
            Visit provider <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  )
}
