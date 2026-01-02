import { useState } from "react";
import Header from "./components/Header";
import MarksForm from "./components/MarksForm";
import ResultCard from "./components/ResultCard";
import "./App.css";

function App() {
  const [result, setResult] = useState(null);

  return (
    <div className="app">
      <div className="section header-section">
        <Header />
      </div>

      <div className="section form-section">
        <MarksForm setResult={setResult} />
      </div>

      {result && (
        <div className="section result-section">
          <ResultCard result={result} />
        </div>
      )}
    </div>
  );
}

export default App;
