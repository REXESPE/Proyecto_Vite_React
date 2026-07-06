// src/components/FormularioPuntos.jsx
import React from 'react';

function FormularioPuntos({ puntos, onCambiar }) {
  const manejarCambio = (campo) => (evento) => {
    const valor = evento.target.value === '' ? 0 : parseFloat(evento.target.value);
    onCambiar(campo, valor);
  };

  return (
    <div className="formulario-puntos">
      <div className="grupo-punto">
        <h3>Punto A (x₁, y₁)</h3>
        <div className="inputs-inline">
          <label>
            <span>x₁</span>
            <input type="number" value={puntos.x1} onChange={manejarCambio("x1")} />
          </label>
          <label>
            <span>y₁</span>
            <input type="number" value={puntos.y1} onChange={manejarCambio("y1")} />
          </label>
        </div>
      </div>

      <div className="grupo-punto">
        <h3>Punto B (x₂, y₂)</h3>
        <div className="inputs-inline">
          <label>
            <span>x₂</span>
            <input type="number" value={puntos.x2} onChange={manejarCambio("x2")} />
          </label>
          <label>
            <span>y₂</span>
            <input type="number" value={puntos.y2} onChange={manejarCambio("y2")} />
          </label>
        </div>
      </div>
    </div>
  );
}

// ¡Esta es la línea que faltaba y causaba el error!
export default FormularioPuntos;