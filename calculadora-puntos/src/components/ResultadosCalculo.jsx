// src/components/ResultadosCalculo.jsx
import React from 'react';

function ResultadosCalculo({ distancia, puntoMedio, pendiente }) {
  return (
    <div className="panel-resultados">
      <h2>Resultados del Cálculo</h2>
      
      <div className="tarjeta-resultado">
        <span className="etiqueta">Distancia entre A y B</span>
        <span className="valor">{distancia.toFixed(2)}</span>
      </div>

      <div className="tarjeta-resultado">
        <span className="etiqueta">Punto Intermedio</span>
        <span className="valor">({puntoMedio.x.toFixed(2)}, {puntoMedio.y.toFixed(2)})</span>
      </div>

      <div className="tarjeta-resultado">
        <span className="etiqueta">Pendiente de la Recta</span>
        <span className="valor destacable">
          {pendiente === null ? "Indefinida (Línea Vertical)" : pendiente.toFixed(2)}
        </span>
      </div>
    </div>
  );
}

export default ResultadosCalculo;