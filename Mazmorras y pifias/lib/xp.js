// Cálculo de XP Incremental
export const getRequiredXP = (currentLevel) => {
  const baseXP = 100;
  // Fórmula: Base * (Nivel ^ 2.5)
  return Math.floor(baseXP * Math.pow(currentLevel, 2.5));
};

// Ejemplo de uso:
// Si el nivel es 1, necesita 100 XP.
// Si el nivel es 10, necesita 10,000 XP.
