// PARTIE 1 — Fonctions pures et effets de bord

let counter = 0;

export function add(a: number, b: number): number {
  return a + b;
}

export function increment(): number {
  counter++;
  return counter;
}

export function resetCounter(): void {
  counter = 0;
}

export function runPartie1(): void {
  console.log(" PARTIE 1 — Fonctions pures et effets de bord \n");

  console.log("Test de add (fonction pure) :");
  console.log("  add(2, 3):", add(2, 3));
  console.log("  add(2, 3):", add(2, 3));
  console.log("  → Résultat toujours identique \n");

  console.log("Test de increment (fonction impure) :");
  resetCounter();
  console.log("  increment():", increment());
  console.log("  increment():", increment());
  console.log("  → Résultat différent à chaque appel \n");

  console.log(" Explications :");
  console.log(" add est prévisible car elle ne dépend QUE de ses arguments");
  console.log(" increment n'est PAS prévisible car elle modifie une variable globale\n");
}