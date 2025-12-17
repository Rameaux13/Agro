import './App.css';
import { useState, useEffect } from 'react';
import FeaturedProducts from './components/FeaturedProducts';
import ProductList from './components/ProductList';
import Statistics from './components/Statistics';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Récupération des produits depuis l'API
    fetch('https://api.escuelajs.co/api/v1/products')
      .then(response => {
        if (!response.ok) {
          throw new Error('Erreur lors du chargement des données');
        }
        return response.json();
      })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="App"><div className="loading">Chargement des produits...</div></div>;
  }

  if (error) {
    return <div className="App"><p className="error">Erreur : {error}</p></div>;
  }

  return (
    <div className="App">
      <header className="header">
        <h1>🌿 AgroMap Shop</h1>
        <p className="subtitle">Votre marketplace de produits naturels</p>
      </header>
      
      <Statistics products={products} />
      <FeaturedProducts products={products} />
      <ProductList products={products} />
    </div>
  );
}

export default App;