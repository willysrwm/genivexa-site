import { useParams, Link } from 'react-router-dom';
import { articles } from '../data/articles';
import ReviewSchema from '../components/ReviewSchema';
import ImageCarousel from '../components/ImageCarousel';
import { useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const articleImages = {
  'make-vs-zapier': [
    '/images/make-sary-1.jpg', 
    '/images/make-sary-2.jpg',
    '/images/make-sary-3.jpg',
    '/images/make-sary-4.jpg',
    '/images/make-sary-5.jpg'
  ],
  'speechify-vs-naturalreader': [
    '/images/speechify-1.jpg',
    '/images/speechify-2.jpg',
    '/images/speechify-3.jpg',
    '/images/speechify-4.jpg',
    '/images/speechify-5.jpg'
  ]
};

export default function Article() {
  const { slug } = useParams();
  const article = articles.find((a) => a.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!article) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Article non trouvé</h1>
        <Link to="/blog" className="text-primary-600 font-semibold hover:underline">
          ← Retour au blog
        </Link>
      </div>
    );
  }

  // --- FANOVANA: Manala ny lohateny voalohany ao anatin'ny content ---
  // Ity code ity dia mitady ny andalana manomboka amin'ny "# " ary manala azy io
  const cleanContent = article.content.replace(/^#\s.*\n?/, '').trim();

  return (
    <div className="py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SEO SCHEMA */}
        {article.slug === 'make-vs-zapier' && (
          <ReviewSchema 
            toolName="Make (Integromat)"
            ratingValue="4.8"
            reviewCount="1250"
            description="Make est plus puissant et moins cher que Zapier."
            affiliateUrl="https://www.make.com/en/register?pc=genivexa"
          />
        )}

        {/* Bouton Retour */}
        <Link to="/blog" className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 mb-8 transition-colors">
          ← Retour au blog
        </Link>

        {/* Header (Titre, Catégorie, Date) */}
        <div className="mb-10 text-center">
          <span className="text-xs font-semibold text-primary-600 bg-primary-50 px-3 py-1 rounded-full uppercase tracking-wider">
            {article.category}
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mt-6 mb-4 leading-tight">
            {article.title}
          </h1>
          <p className="text-gray-500 font-medium">
            {article.date} • {article.readTime} de lecture • Par {article.author}
          </p>
        </div>

        {/* --- SARIN'NY CAROUSEL (Eto ambony, eo ambanin'ny Date) --- */}
        <ImageCarousel images={articleImages[article.slug] || []} />

        {/* Votoatin'ny Article (Nampiasa ny cleanContent tsy misy lohateny) */}
        <div className="article-content">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {cleanContent}
          </ReactMarkdown>
        </div>
        
        {/* CTA farany */}
        <div className="mt-16 pt-8 border-t border-gray-200 text-center">
          <Link 
            to="/blog" 
            className="inline-block bg-primary-600 text-white font-bold py-3 px-8 rounded-xl hover:bg-primary-700 transition duration-300 shadow-md"
          >
            Voir tous les articles
          </Link>
        </div>

      </div>
    </div>
  );
}
