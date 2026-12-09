import { useState, useEffect } from 'react';

export default function ImageCarousel({ images }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

  if (!images || images.length === 0) return null;

  return (
    <div className="relative w-full h-72 md:h-[500px] rounded-2xl overflow-hidden mb-12 shadow-lg group bg-gray-100">
      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Natao object-cover mba tsy hikorontana, fa raha tianao hiseho daholo ny sary dia ovay ho object-contain */}
          <img
            src={img}
            alt={`Slide ${index + 1}`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/5"></div>
        </div>
      ))}
      
      {/* LOGO EO AMBANY HAFA (Watermark) - Ovay ny src raha ilaina */}
      <div className="absolute top-4 right-4 z-20 bg-white/80 backdrop-blur-sm p-2 rounded-xl shadow-sm">
        <img 
          src="/logo.png" // Ampidiro ao amin'ny public/ ny logo-nao ary ovay ny anarany eto
          alt="GeniVexa Logo" 
          className="h-8 w-auto object-contain" 
        />
      </div>

      {/* Teboka (dots) eo ambany */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              index === currentIndex ? 'bg-emerald-500 w-6' : 'bg-white/70 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
