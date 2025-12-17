import React from 'react';

// Composant pour afficher la liste complète des produits
function ProductList({ products }) {
  return (
    <div className="product-list">
      <h2>Tous nos Produits</h2>
      <div className="products-grid">
        {/* Parcours et affichage de chaque produit */}
        {products.map((product) => (
          <div key={product.id} className="product-card">
            {/* Image du produit */}
            <img src={product.images[0]} alt={product.title} />
            {/* Nom du produit */}
            <h3>{product.title}</h3>
            {/* Prix converti en CFA (1€ = 655 CFA) */}
            <p className="price">{(product.price * 655).toLocaleString()} CFA</p>
            {/* Catégorie du produit */}
            <p className="category">{product.category.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;