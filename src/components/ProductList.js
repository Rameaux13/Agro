import React from 'react';

function ProductList({ products }) {
  return (
    <div className="product-list">
      <h2>Tous nos Produits</h2>
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.images[0]} alt={product.title} />
            <h3>{product.title}</h3>
            <p className="price">{(product.price * 655).toLocaleString()} CFA</p>
            <p className="category">{product.category.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;