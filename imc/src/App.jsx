import OrcamentoCalc from "./components/OrcamentoCalc";
import OrcamentoTable from "./components/OrcamentoTable";
import { data } from "./data/projetoData";
import { useState } from "react";
import "./App.css";

function App() {

  const [orcamento, setOrcamento] = useState("");
  const [classification, setClassification] = useState("");
  const [complexity, setComplexity] = useState("");

  const calcOrcamento = (e, valorHora, horasProjeto, urgente) => {
    e.preventDefault();

    if (!valorHora || !horasProjeto) return;

    const valorHoraFloat = +valorHora.replace(",", ".");
    const horasFloat = +horasProjeto.replace(",", ".");

    let total = valorHoraFloat * horasFloat;

    if (urgente) {
      total = total * 1.2;
    }

    const resultado = total.toFixed(2);

    setOrcamento(resultado);

    data.forEach((item) => {
      if (resultado >= item.min && resultado <= item.max) {
        setClassification(item.classification);
        setComplexity(item.complexity);
      }
    });
  };

  const resetCalc = () => {
    setOrcamento("");
    setClassification("");
    setComplexity("");
  };

  return (
    <div className="container">

      {!orcamento ? (
        <OrcamentoCalc calcOrcamento={calcOrcamento} />
      ) : (
        <OrcamentoTable
          data={data}
          orcamento={orcamento}
          classification={classification}
          complexity={complexity}
          resetCalc={resetCalc}
        />
      )}

    </div>
  );
}

export default App;