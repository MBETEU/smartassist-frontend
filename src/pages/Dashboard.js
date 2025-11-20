import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Dashboard() {
  return (
    <div className="layout">
      <Navbar />
      <Sidebar />
      <div className="content">
        <h2>Bienvenue dans votre espace</h2>
      </div>
    </div>
  );
}
