import Button from "./Button";
import "./OrcamentoTable.css";

const OrcamentoTable = ({ data, orcamento, classification, complexity, resetCalc }) => {
  return (
    <div id="result-container">

      <h2>Resultado do Orçamento</h2>

      <p>
        Valor total do projeto: <strong>R$ {orcamento}</strong>
      </p>

      <p>
        Categoria: <strong>{classification}</strong>
      </p>

      <p>
        Complexidade: <strong>{complexity}</strong>
      </p>

      <h3>Faixas de Orçamento</h3>

      <div className="table-header">
        <h4>Categoria</h4>
        <h4>Projeto</h4>
        <h4>Faixa de preço</h4>
      </div>

      {data.map((item) => (
        <div className="table-data" key={item.classification}>
          <p>{item.classification}</p>
          <p>{item.info}</p>
          <p>R$ {item.min} - R$ {item.max}</p>
        </div>
      ))}

      <Button id="back-btn" text="Voltar" action={resetCalc} />

    </div>
  );
};

export default OrcamentoTable;