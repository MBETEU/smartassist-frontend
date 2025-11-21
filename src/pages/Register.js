import { useState } from "react";
import { registerUser } from "../api/authApi";
import "../styles/register.css";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser(form);
      setMessage("Inscription réussie ! Vous pouvez vous connecter.");
    } catch (err) {
      setMessage("Erreur : " + (err.response?.data?.detail || "Veuillez réessayer."));
    }
  };

  return (
    <div className="register-container">

      <div className="register-card">

        <h2 className="register-title">Créer un compte</h2>

        <form onSubmit={handleSubmit} className="register-form">

          <input
            type="email"
            placeholder="Email"
            className="register-input"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Mot de passe"
            className="register-input"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <button type="submit" className="register-submit">
            S’inscrire
          </button>
        </form>

        <p className="register-message">{message}</p>

        <p className="register-login-text">
          Déjà un compte ?
          <span
            className="register-login-link"
            onClick={() => navigate("/login")}
          >
            Se connecter
          </span>
        </p>

      </div>
    </div>
  );
}
