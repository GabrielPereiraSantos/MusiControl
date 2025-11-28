import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Dashboard.css"; 

function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loggedUser = localStorage.getItem("user");
    if (loggedUser) {
      setUser(JSON.parse(loggedUser));
    } else {
      navigate("/");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  if (!user) return null;

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h1 className="dashboard-title">Bem-vindo, {user.name}!</h1>

        <div className="dashboard-options">
          <Link className="dashboard-btn" to="/Patrimonio">
            Patrimônios
          </Link>

          <Link className="dashboard-btn" to="/Relatorios">
            Relatórios
          </Link>

          <Link className="dashboard-btn" to="/Acesso">
            Controle de Acesso
          </Link>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Sair
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
