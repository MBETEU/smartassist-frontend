import { useEffect, useState } from "react";
import {
  getCategories,
  createCategory,
  deleteCategory,
  updateCategory
} from "../api/categoryApi";
import "../styles/categories.css";
import { useNavigate } from "react-router-dom";

export default function Categories() {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");

  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  const load = async () => {
    const res = await getCategories();
    setCategories(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async () => {
    if (!name.trim()) return;
    await createCategory({ name });
    setName("");
    load();
  };

  const handleEdit = async () => {
    if (!editName.trim()) return;
    await updateCategory(editId, { name: editName });
    setEditId(null);
    setEditName("");
    load();
  };

  return (
    <div className="cat-container">

      {/* 🔙 Bouton retour en haut à droite */}
      <div className="top-bar">
        <button className="back-btn" onClick={() => navigate("/dashboard")}>
          ← Retour
        </button>
      </div>

      <div className="cat-card">
        <h2 className="cat-title">Gestion des catégories</h2>

        <div className="cat-add">
          <input
            className="cat-input"
            placeholder="Nouvelle catégorie"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button className="cat-btn add" onClick={handleAdd}>
            Ajouter
          </button>
        </div>

        <ul className="cat-list">
          {categories.map((c) => (
            <li key={c.id} className="cat-item">
              <span className="cat-name">{c.name}</span>

              <div className="cat-actions">
                <button
                  className="cat-btn edit"
                  onClick={() => {
                    setEditId(c.id);
                    setEditName(c.name);
                  }}
                >
                  Éditer
                </button>

                <button
                  className="cat-btn delete"
                  onClick={() => deleteCategory(c.id).then(load)}
                >
                  Supprimer
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {editId && (
        <div className="edit-modal-overlay">
          <div className="edit-modal">
            <h3>Modifier la catégorie</h3>
            <input
              className="cat-input"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
            />
            <div className="edit-modal-actions">
              <button className="cat-btn add" onClick={handleEdit}>
                Enregistrer
              </button>
              <button
                className="cat-btn delete"
                onClick={() => setEditId(null)}
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
