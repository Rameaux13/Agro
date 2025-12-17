import React from 'react';

// Composant pour le pied de page
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Section À propos */}
        <div className="footer-section">
          <h3>🌿 AgroMap</h3>
          <p>Votre partenaire pour des produits de qualité</p>
        </div>
        {/* Section Contact */}
        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: contact@agromap.com</p>
          <p>Tél: +225 07 00 13 36 95</p>
        </div>
        {/* Section Réseaux sociaux */}
        <div className="footer-section">
          <h4>Suivez-nous</h4>
          <p>Facebook | Instagram | Twitter</p>
        </div>
      </div>
      {/* Copyright */}
      <div className="footer-bottom">
        <p>&copy; 2025 AgroMap. Tous droits réservés.</p>
      </div>
    </footer>
  );
}

export default Footer;