import { useState, useContext } from "react";
import { loginUser } from "../api/authApi";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser(form);
      login(res.data.access_token, form.email);
      navigate("/dashboard");
    } catch (err) {
      setError("Identifiants incorrects");
    }
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <h2 className="login-title">Connexion</h2>

        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="email"
            placeholder="Email"
            className="login-input"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Mot de passe"
            className="login-input"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <button type="submit" className="login-submit">
            Se connecter
          </button>
        </form>

        {error && <p className="login-error">{error}</p>}

        <p className="login-register-text">
          Pas encore de compte ?
          <span className="login-register-link" onClick={() => navigate("/register")}>
            Créer un compte
          </span>
        </p>
      </div>
    </div>
  );
}
