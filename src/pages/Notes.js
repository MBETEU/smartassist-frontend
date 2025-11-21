import { useEffect, useState } from "react";
import {
  getNotes,
  createNote,
  deleteNote,
  updateNote,
} from "../api/noteApi";
import { getCategories } from "../api/categoryApi";
import "../styles/notes.css";
import { useNavigate } from "react-router-dom";

export default function Notes() {
  const navigate = useNavigate();

  const [notes, setNotes] = useState([]);
  const [categories, setCategories] = useState([]);

  const [note, setNote] = useState({
    title: "",
    content: "",
    category_id: null,
  });

  // 🔍 Recherche
  const [search, setSearch] = useState("");

  // 🎚️ Filtre catégorie
  const [filterCategory, setFilterCategory] = useState("all");

  // ✏️ Édition
  const [editId, setEditId] = useState(null);
  const [editNote, setEditNote] = useState({
    title: "",
    content: "",
    category_id: null,
  });

  const load = async () => {
    setNotes((await getNotes()).data);
    setCategories((await getCategories()).data);
  };

  useEffect(() => {
    load();
  }, []);

  const addNote = async () => {
    await createNote(note);
    setNote({ title: "", content: "", category_id: null });
    load();
  };

  const saveEdit = async () => {
    await updateNote(editId, editNote);
    setEditId(null);
    load();
  };

  // 🔎 Filtrage des notes
  const filteredNotes = notes.filter((n) => {
    const matchSearch =
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.content.toLowerCase().includes(search.toLowerCase()) ||
      (n.tags || []).some((t) =>
        t.toLowerCase().includes(search.toLowerCase())
      );

    const matchCategory =
      filterCategory === "all"
        ? true
        : n.category_id === Number(filterCategory);

    return matchSearch && matchCategory;
  });

  return (
    <div className="notes-container">

      {/* 🔙 Bouton retour */}
      <div className="top-bar">
      <button
        className="back-btn"
        onClick={() => navigate("/dashboard")}
      >
        ← Retour
      </button>
      </div>

      <div className="notes-card">
        <h2 className="notes-title">Gestion des notes</h2>

        {/* 🔍 Barre de recherche */}
        <input
          className="note-input search-bar"
          placeholder="Rechercher une note..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* 🎚️ Filtre catégorie */}
        <select
          className="note-select filter-select"
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="all">-- Toutes les catégories --</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        {/* ➕ Formulaire d'ajout */}
        <div className="note-form">
          <input
            className="note-input"
            placeholder="Titre"
            value={note.title}
            onChange={(e) =>
              setNote({ ...note, title: e.target.value })
            }
          />

          <textarea
            className="note-textarea"
            placeholder="Contenu"
            value={note.content}
            onChange={(e) =>
              setNote({ ...note, content: e.target.value })
            }
          />

          <select
            className="note-select"
            onChange={(e) =>
              setNote({
                ...note,
                category_id: Number(e.target.value),
              })
            }
          >
            <option>--Catégorie--</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <button className="note-btn add" onClick={addNote}>
            Ajouter
          </button>
        </div>

        {/* 📝 Liste des notes */}
        <ul className="notes-list">
          {filteredNotes.map((n) => (
            <li key={n.id} className="notes-item">
              <div className="note-header">
                <b className="note-title">{n.title}</b>

                <div className="note-actions">
                  <button
                    className="note-btn edit"
                    onClick={() => {
                      setEditId(n.id);
                      setEditNote({
                        title: n.title,
                        content: n.content,
                        category_id: n.category_id,
                      });
                    }}
                  >
                    Éditer
                  </button>

                  <button
                    className="note-btn delete"
                    onClick={() => deleteNote(n.id).then(load)}
                  >
                    Supprimer
                  </button>
                </div>
              </div>

              <p className="note-summary">{n.summary}</p>

              <div className="note-tags">
                {(n.tags || []).map((tag, i) => (
                  <span key={i} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* ✏️ MODALE EDIT */}
      {editId && (
        <div className="edit-modal-overlay">
          <div className="edit-modal">
            <h3>Modifier la note</h3>

            <input
              className="note-input"
              value={editNote.title}
              onChange={(e) =>
                setEditNote({
                  ...editNote,
                  title: e.target.value,
                })
              }
            />

            <textarea
              className="note-textarea"
              value={editNote.content}
              onChange={(e) =>
                setEditNote({
                  ...editNote,
                  content: e.target.value,
                })
              }
            />

            <select
              className="note-select"
              value={editNote.category_id}
              onChange={(e) =>
                setEditNote({
                  ...editNote,
                  category_id: Number(e.target.value),
                })
              }
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>

            <div className="edit-modal-actions">
              <button className="note-btn add" onClick={saveEdit}>
                Enregistrer
              </button>
              <button
                className="note-btn delete"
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
