import { useParams, Link } from 'react-router-dom';
import { articles } from '../data/articles';
import ReviewSchema from '../components/ReviewSchema';
import { useEffect } from 'react';

export default function Article() {
  const { slug } = useParams();
  const article = articles.find((a) => a.slug === slug);

  // Mamerina any ambony ny fifindrana pejy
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

  return (
    <div className="py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- SEO SCHEMA (Miasa ao ambadika) --- */}
        {article.slug === 'make-vs-zapier' && (
          <ReviewSchema 
            toolName="Make (Integromat)"
            ratingValue="4.8"
            reviewCount="1250"
            description="Make est plus puissant et moins cher que Zapier. Idéal pour les workflows complexes."
            affiliateUrl="https://www.make.com/en/register?pc=genivexa"
          />
        )}
        {article.slug === 'speechify-vs-naturalreader' && (
          <ReviewSchema 
            toolName="Speechify"
            ratingValue="4.9"
            reviewCount="3200"
            description="Speechify est le leader de la synthèse vocale avec des voix IA ultra-réalistes."
            affiliateUrl="https://speechify.com/" 
          />
        )}
        {/* -------------------------------------- */}

        {/* Bouton Retour */}
        <Link to="/blog" className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 mb-8 transition-colors">
          ← Retour au blog
        </Link>

        {/* Header an'ny Article */}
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

        {/* Sary (Raha misy) */}
        <div className="w-full h-64 md:h-96 bg-gray-100 rounded-2xl mb-10 flex items-center justify-center border border-gray-200">
           <span className="text-gray-400 font-medium">Image de l'article (à ajouter plus tard)</span>
        </div>

        {/* Votoatin'ny Article (Markdown) */}
        {/* Nampiasa prose classes an'i Tailwind ho an'ny endrika lahatsoratra */}
        <div 
          className="prose prose-lg prose-emerald max-w-none text-gray-700 leading-relaxed
                     prose-headings:font-bold prose-headings:text-gray-900 
                     prose-a:text-primary-600 prose-a:no-underline hover:prose-a:underline
                     prose-strong:text-gray-900 prose-ul:list-disc prose-ul:pl-5"
          dangerouslySetInnerHTML={{ __html: article.content.replace(/\n/g, '<br/>') }} 
        />
        
        {/* CTA farany (Bouton maitso) */}
        <div className="mt-16 pt-8 border-t border-gray-200 text-center">
          <p className="text-gray-600 mb-4">Vous avez aimé cet article ? Découvrez nos autres guides.</p>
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
