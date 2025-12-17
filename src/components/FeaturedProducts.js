import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

// Composant pour afficher les produits vedettes dans un carrousel
function FeaturedProducts({ products }) {
  // Configuration du carrousel
  const settings = {
    dots: true, // Points de navigation en bas
    infinite: true, // Défilement infini
    speed: 500, // Vitesse de transition
    slidesToShow: 3, // Nombre de produits visibles
    slidesToScroll: 1, // Nombre de produits à faire défiler
    autoplay: true, // Défilement automatique
    autoplaySpeed: 3000, // Vitesse du défilement auto (3 secondes)
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
        }
      }
    ]
  };

  // Sélection des 6 premiers produits pour le carrousel
  const featuredProducts = products.slice(0, 6);

  return (
    <div className="featured-products">
      <h2>Produits Vedettes</h2>
      <Slider {...settings}>
        {featuredProducts.map((product) => (
          <div key={product.id} className="featured-card">
            <img src={product.images[0]} alt={product.title} />
            <h3>{product.title}</h3>
            {/* Conversion du prix en CFA (1€ = 655 CFA) */}
            <p className="price">{(product.price * 655).toLocaleString()} CFA</p>
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default FeaturedProducts;