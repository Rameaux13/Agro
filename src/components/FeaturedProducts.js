import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

function FeaturedProducts({ products }) {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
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

  // Prendre les 6 premiers produits pour le carrousel
  const featuredProducts = products.slice(0, 6);

  return (
    <div className="featured-products">
      <h2>Produits Vedettes</h2>
      <Slider {...settings}>
        {featuredProducts.map((product) => (
          <div key={product.id} className="featured-card">
            <img src={product.images[0]} alt={product.title} />
            <h3>{product.title}</h3>
            <p className="price">{(product.price * 655).toLocaleString()} CFA</p>
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default FeaturedProducts;