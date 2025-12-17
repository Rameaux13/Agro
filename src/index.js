import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Point d'entrée de l'application React
// Création de la racine React et rendu du composant App
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);