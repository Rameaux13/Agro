import './App.css';
import { useState, useEffect } from 'react';
import FeaturedProducts from './components/FeaturedProducts';
import ProductList from './components/ProductList';
import Statistics from './components/Statistics';
import Footer from './components/Footer';

// Composant principal de l'application
function App() {
  // États pour gérer les produits, le chargement et les erreurs
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Récupération des produits depuis l'API au chargement
  useEffect(() => {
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

  // Affichage pendant le chargement
  if (loading) {
    return <div className="App"><div className="loading">Chargement des produits...</div></div>;
  }

  // Affichage en cas d'erreur
  if (error) {
    return <div className="App"><p className="error">Erreur : {error}</p></div>;
  }

  return (
    <div className="App">
      <header className="header">
        <h1>🌿 AgroMap</h1>
      </header>
      
      <Statistics products={products} />
      <FeaturedProducts products={products} />
      <ProductList products={products} />
      <Footer />
    </div>
  );
}

export default App;