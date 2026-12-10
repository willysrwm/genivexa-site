import { useParams, Link } from 'react-router-dom';
import { articles } from '../data/articles';
import ReviewSchema from '../components/ReviewSchema';
import ImageCarousel from '../components/ImageCarousel';
import { useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

// Amboary tsara ny anaran'ny sary eto. 
// Raha .png no tena extension, ataovy .png. Raha .jpg, ataovy .jpg.
const articleImages = {
  'make-vs-zapier': [
    '/images/make-1.jpg', 
    '/images/make-2.jpg',
    '/images/make-3.jpg',
    '/images/make-4.jpg',
    '/images/make-5.jpg'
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

  // Manala ny lohateny voalohany ao anatin'ny content
  const cleanContent = article.content.replace(/^#\s.*\n?/, '').trim();
  
  // Raiso ny lisitry ny sary
  const currentImages = articleImages[article.slug] || [];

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

        {/* Header */}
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

        {/* --- SARIN'NY CAROUSEL --- */}
        {currentImages.length > 0 ? (
          <ImageCarousel images={currentImages} />
        ) : (
          // Raha tsy misy sary voasoratra, dia aseho ity "placeholder" tsara tarehy ity
          <div className="w-full h-64 md:h-96 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl mb-10 flex flex-col items-center justify-center border border-emerald-100 shadow-sm">
            <svg className="w-16 h-16 text-emerald-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
            </svg>
            <span className="text-emerald-700 font-medium">Illustration bientôt disponible</span>
          </div>
        )}

        {/* Votoatin'ny Article */}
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
