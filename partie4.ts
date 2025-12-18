// PARTIE 4 — map, filter, reduce

export function exercice41(numbers: number[]): number {
  return numbers
    .filter((n) => n % 2 === 0)
    .map((n) => n * 2)
    .reduce((acc, n) => acc + n, 0);
}

export function sum(arr: number[]): number {
  return arr.reduce((acc, n) => acc + n, 0);
}

export function average(arr: number[]): number {
  if (arr.length === 0) return 0;
  return sum(arr) / arr.length;
}

export function product(arr: number[]): number {
  return arr.reduce((acc, n) => acc * n, 1);
}

export function runPartie4(): void {
  console.log(" PARTIE 4 — map, filter, reduce \n");

  const numbers = [1, 2, 3, 4, 5, 6];
  console.log("Tableau de départ:", numbers, "\n");

  console.log("Exercice 4.1 : Filtrer pairs → Doubler → Somme");
  const result = exercice41(numbers);
  console.log("  Résultat:", result, "\n");

  console.log("Exercice 4.2 : Fonctions d'agrégation");
  console.log("  sum([1, 2, 3, 4, 5, 6])     =", sum(numbers));
  console.log("  average([1, 2, 3, 4, 5, 6]) =", average(numbers));
  console.log("  product([1, 2, 3, 4, 5, 6]) =", product(numbers));

  console.log("\n Toutes les fonctions sont PURES et n'utilisent PAS de boucle for\n");
}