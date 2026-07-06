// src/App.jsx
import { useState } from "react";
import FormularioPuntos from "./components/FormularioPuntos";
import ResultadosCalculo from "./components/ResultadosCalculo";
import {
  calcularDistancia,
  calcularPuntoMedio,
  calcularPendiente,
} from "./utils/geometria";
import "./App.css";

function App() {
  const [puntos, setPuntos] = useState({ x1: 0, y1: 0, x2: 0, y2: 0 });

  const actualizarCoordenada = (campo, valor) => {
    setPuntos((estadoAnterior) => ({
      ...estadoAnterior,
      [campo]: valor,
    }));
  };

  const { x1, y1, x2, y2 } = puntos;
  
  const distancia = calcularDistancia(x1, y1, x2, y2);
  const puntoMedio = calcularPuntoMedio(x1, y1, x2, y2);
  const pendiente = calcularPendiente(x1, y1, x2, y2);

  return (
    <div className="contenedor-principal">
      <header className="app-header">
        <h1>Calculadora Geométrica</h1>
        <p>Operaciones entre dos puntos en el plano cartesiano</p>
      </header>
      
      <main className="app-contenido">
        <FormularioPuntos puntos={puntos} onCambiar={actualizarCoordenada} />
        <ResultadosCalculo 
          distancia={distancia} 
          puntoMedio={puntoMedio} 
          pendiente={pendiente} 
        />
      </main>
    </div>
  );
}

export default App;