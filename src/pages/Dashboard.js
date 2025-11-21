import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { Bar } from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import "../styles/dashboard.css";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Dashboard() {
  const [stats, setStats] = useState({
    total_categories: 0,
    total_notes: 0,
  });

  const [chartData, setChartData] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/dashboard/stats", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setStats(res.data));

    axios
      .get("http://localhost:8000/api/dashboard/notes-by-category", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        const categories = res.data.map((item) => item.category);
        const counts = res.data.map((item) => item.count);

        setChartData({
          labels: categories,
          datasets: [
            {
              label: "Nombre de notes",
              data: counts,
              backgroundColor: "#4F46E5",
            },
          ],
        });
      })
      .catch((err) =>
        console.error("Erreur lors du chargement du diagramme :", err)
      );
  }, []);

  return (
    <div className="layout">
      <Navbar />
      <Sidebar />

      <div className="content">
        <h2>Bienvenue dans votre espace</h2>

        <div className="stats-container">
          <div className="stat-box">
            <h3>Catégories</h3>
            <p>{stats.total_categories}</p>
          </div>

          <div className="stat-box">
            <h3>Notes</h3>
            <p>{stats.total_notes}</p>
          </div>
        </div>

        <h3 style={{ marginTop: "40px" }}>Répartition des notes par catégorie</h3>

        <div className="chart-container">
          {chartData && (
            <Bar
              data={chartData}
              options={{
                responsive: true,
                plugins: {
                  legend: { display: true },
                  title: { display: true },
                },
                scales: {
                  y: {
                    beginAtZero: true,
                    ticks: { stepSize: 1, precision: 0 },
                  },
                },
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
