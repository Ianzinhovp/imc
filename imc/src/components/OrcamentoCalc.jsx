import Button from "./Button";
import { useState } from "react";
import "./OrcamentoCalc.css";

const OrcamentoCalc = ({ calcOrcamento }) => {
  const [valorHora, setValorHora] = useState("");
  const [horasProjeto, setHorasProjeto] = useState("");
  const [urgente, setUrgente] = useState(false);

  const clearForms = (e) => {
    e.preventDefault();
    setValorHora("");
    setHorasProjeto("");
    setUrgente(false);
  };

  const validDigits = (text) => {
    return text.replace(/[^0-9,]/g, "");
  };

  const handleValorHora = (e) => {
    setValorHora(validDigits(e.target.value));
  };

  const handleHoras = (e) => {
    setHorasProjeto(validDigits(e.target.value));
  };

  return (
    <div id="calc-container">
      <h2>Calculadora de Orçamento Freelancer</h2>

      <form>

        <div className="form-control">
          <label>Valor da sua Hora (R$)</label>
          <input
            type="text"
            placeholder="Ex: 50"
            value={valorHora}
            onChange={handleValorHora}
          />
        </div>

        <div className="form-control">
          <label>Estimativa de Horas do Projeto</label>
          <input
            type="text"
            placeholder="Ex: 40"
            value={horasProjeto}
            onChange={handleHoras}
          />
        </div>

        <div className="form-control">
          <label>
            <input
              type="checkbox"
              checked={urgente}
              onChange={(e) => setUrgente(e.target.checked)}
            />
            Projeto Urgente (+20%)
          </label>
        </div>

        <div className="action-control">
          <Button
            id="calc-btn"
            text="Calcular"
            action={(e) =>
              calcOrcamento(e, valorHora, horasProjeto, urgente)
            }
          />

          <Button
            id="clear-btn"
            text="Limpar"
            action={clearForms}
          />
        </div>

      </form>
    </div>
  );
};

export default OrcamentoCalc;