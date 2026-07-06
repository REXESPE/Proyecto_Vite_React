// src/utils/geometria.js

export function calcularDistancia(x1, y1, x2, y2) {
  return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
}

export function calcularPuntoMedio(x1, y1, x2, y2) {
  return {
    x: (x1 + x2) / 2,
    y: (y1 + y2) / 2,
  };
}

export function calcularPendiente(x1, y1, x2, y2) {
  if (x2 === x1) {
    return null; // Recta vertical
  }
  return (y2 - y1) / (x2 - x1);
}