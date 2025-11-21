import { Link } from "react-router-dom";
import "../styles/HomePage.css";

export default function HomePage() {
  return (
    <div className="home-container">
      <header className="home-header">
        <h1 className="logo">SMARTASSIST</h1>
      </header>

      <div className="home-content">
        <h2>Votre assistant intelligent pour la gestion et l’automatisation</h2>
        <p className="home-description">
          SmartAssist est une solution intelligente qui vous aide à gérer vos tâches, organiser vos activités, 
          automatiser vos processus et gagner du temps grâce à une interface simple, moderne et efficace.
        </p>

        <div className="home-buttons">
          <Link to="/login" className="btn login-btn">Login</Link>
          <Link to="/register" className="btn register-btn">Register</Link>
        </div>
      </div>

      <footer className="home-footer">
        © {new Date().getFullYear()} SmartAssist — Tous droits réservés.
      </footer>
    </div>
  );
}
