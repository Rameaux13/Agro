import React from 'react';

// Composant pour afficher les statistiques des produits
function Statistics({ products }) {
  // Calcul du nombre total de produits
  const totalProducts = products.length;
  
  // Calcul du prix moyen en CFA
  const averagePrice = products.length > 0
    ? Math.round((products.reduce((sum, product) => sum + product.price, 0) / products.length) * 655)
    : 0;
  
  // Calcul du prix minimum en CFA
  const minPrice = products.length > 0
    ? Math.round(Math.min(...products.map(p => p.price)) * 655)
    : 0;
  
  // Calcul du prix maximum en CFA
  const maxPrice = products.length > 0
    ? Math.round(Math.max(...products.map(p => p.price)) * 655)
    : 0;

  return (
    <div className="statistics">
      <h2>Statistiques des Produits</h2>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Produits disponibles</h3>
          <p>{totalProducts}</p>
        </div>
        <div className="stat-card">
          <h3>Prix moyen</h3>
          <p>{averagePrice.toLocaleString()} CFA</p>
        </div>
        <div className="stat-card">
          <h3>Prix minimum</h3>
          <p>{minPrice.toLocaleString()} CFA</p>
        </div>
        <div className="stat-card">
          <h3>Prix maximum</h3>
          <p>{maxPrice.toLocaleString()} CFA</p>
        </div>
      </div>
    </div>
  );
}

export default Statistics;