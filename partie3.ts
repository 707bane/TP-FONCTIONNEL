// PARTIE 3 — Fonctions d'ordre supérieur

export function applyNTimes(
  f: (x: number) => number,
  n: number,
  x: number
): number {
  let result = x;
  for (let i = 0; i < n; i++) {
    result = f(result);
  }
  return result;
}

export function double(x: number): number {
  return x * 2;
}

export function incrementValue(x: number): number {
  return x + 1;
}

export function square(x: number): number {
  return x * x;
}

export function runPartie3(): void {
  console.log("PARTIE 3 — Fonctions d'ordre supérieur \n");

  console.log("Test avec double (x * 2) :");
  console.log("  applyNTimes(double, 3, 1) =", applyNTimes(double, 3, 1));
  console.log("  → 1 * 2 * 2 * 2 = 8\n");

  console.log("Test avec increment (x + 1) :");
  console.log("  applyNTimes(incrementValue, 5, 0) =", applyNTimes(incrementValue, 5, 0));
  console.log("  → 0 + 1 + 1 + 1 + 1 + 1 = 5\n");

  console.log(" Fonction d'ordre supérieur = fonction qui prend une fonction en paramètre\n");
}