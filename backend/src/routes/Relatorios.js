import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Relatorios.css";

function Relatorios() {
  const [mes, setMes] = useState("");
  const [ano, setAno] = useState("");

  const dados = [
    { nome: "João Silva", matricula: "12345678901", acessos: 15, semana: "Quinta", horario: "13:40" },
    { nome: "Ana Moraes", matricula: "23456789012", acessos: 15, semana: "Quinta", horario: "15:10" },
    { nome: "Carlos Freitas", matricula: "SIAPE 987654", acessos: 14, semana: "Quarta", horario: "10:25" },
  ];

  return (
    <div className="relatorios-container">

      <Link to="/dashboard" className="back-button">⬅ VOLTAR</Link>

      <img src="/logo.png" className="logo-relatorios" alt="logo" />

      <h1 className="titulo-relatorios">RELATÓRIOS</h1>

      {/* === CARDS SUPERIORES === */}
      <div className="cards-relatorios">
        <div className="card-rel">
          <h3>ENTRADAS NA SEMANA</h3>
          <h2>427 ENTRADAS <span className="positivo">(+7%)</span></h2>
          <div className="grafico-placeholder"></div>
        </div>

        <div className="card-rel vermelho">
          <h3>HORÁRIOS MAIS USADOS</h3>
          <h2>287 ACESSOS <span className="negativo">(-12%)</span></h2>
          <div className="grafico-placeholder"></div>
        </div>

        <div className="card-rel">
          <h3>MAIS USOU (20 ACESSOS)</h3>
          <h2>MARIA CLARA</h2>
          <div className="grafico-placeholder"></div>
        </div>
      </div>

      {/* === FILTROS === */}
      <div className="filtros-area">
        <select value={mes} onChange={e => setMes(e.target.value)}>
          <option value="">Mês</option>
          <option>Janeiro</option>
          <option>Fevereiro</option>
          <option>Março</option>
          <option>Abril</option>
          <option>Maio</option>
          <option>Junho</option>
          <option>Julho</option>
          <option>Agosto</option>
          <option>Setembro</option>
          <option>Outubro</option>
          <option>Novembro</option>
          <option>Dezembro</option>
        </select>

        <select value={ano} onChange={e => setAno(e.target.value)}>
          <option value="">Ano</option>
          <option>2024</option>
          <option>2025</option>
          <option>2026</option>
        </select>
      </div>

      {/* === TABELA === */}
      <table className="tabela-relatorios">
        <thead>
          <tr>
            <th>NOME</th>
            <th>MATRÍCULA / SIAPE</th>
            <th>ACESSOS</th>
            <th>DIA DA SEMANA</th>
            <th>HORÁRIO</th>
          </tr>
        </thead>

        <tbody>
          {dados.map((item, index) => (
            <tr key={index}>
              <td>{item.nome}</td>
              <td>{item.matricula}</td>
              <td>{item.acessos}</td>
              <td>{item.semana}</td>
              <td>{item.horario}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Relatorios;
