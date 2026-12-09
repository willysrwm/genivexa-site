import { useEffect } from 'react';

const ReviewSchema = ({ toolName, ratingValue, reviewCount, affiliateUrl, description }) => {
  useEffect(() => {
    const schemaData = {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": toolName,
      "description": description,
      "brand": { "@type": "Brand", "name": toolName },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": ratingValue,
        "bestRating": "5",
        "ratingCount": reviewCount
      },
      "review": {
        "@type": "Review",
        "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
        "author": { "@type": "Person", "name": "GeniVexa" },
        "reviewBody": description
      },
      "offers": {
        "@type": "Offer",
        "priceCurrency": "USD",
        "price": "9.00",
        "availability": "https://schema.org/InStock",
        "url": affiliateUrl
      }
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schemaData);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, [toolName, ratingValue, reviewCount, affiliateUrl, description]);

  return null; // Tsy hita maso amin'ny efijery fa ho an'ny Google fotsiny
};

export default ReviewSchema;
