import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <Link to="/categories">Catégories</Link>
      <Link to="/notes">Notes</Link>
    </div>
  );
}
