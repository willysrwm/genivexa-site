import React from 'react';
import ReviewSchema from './ReviewSchema';

const BlogPost = ({ article, onBack }) => {
  if (!article) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 bg-white">
      {/* SEO Schema (Miasa ao ambadika) */}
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

      {/* Bouton Retour */}
      <button 
        onClick={onBack} 
        className="mb-8 text-emerald-600 font-semibold hover:text-emerald-800 flex items-center gap-2"
      >
        ← Retour au blog
      </button>

      {/* Header an'ny Article */}
      <div className="mb-10 text-center">
        <span className="bg-emerald-100 text-emerald-800 text-sm font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
          {article.category}
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mt-6 mb-4 leading-tight">
          {article.title}
        </h1>
        <p className="text-gray-500 font-medium">
          {article.date} • {article.readTime} de lecture • Par {article.author}
        </p>
      </div>

      {/* Votoatin'ny Article (Markdown) */}
      <div 
        className="prose prose-lg prose-emerald max-w-none text-gray-700 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: article.content.replace(/\n/g, '<br/>') }} 
      />
      
      {/* Bouton farany */}
      <div className="mt-16 pt-8 border-t border-gray-200 text-center">
        <button 
          onClick={onBack} 
          className="bg-emerald-600 text-white font-bold py-3 px-8 rounded-xl hover:bg-emerald-700 transition duration-300 shadow-md"
        >
          Voir tous les articles
        </button>
      </div>
    </div>
  );
};

export default BlogPost;
