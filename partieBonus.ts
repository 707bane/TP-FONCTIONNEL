// PARTIE BONUS — Cas concret

type User = {
  name: string;
  age: number;
  country: string;
};

export function getFrenchAdults(users: User[]): User[] {
  return users.filter((u) => u.age >= 18 && u.country === "France");
}

export function extractNames(users: User[]): string[] {
  return users.map((u) => u.name);
}

export function sortByAgeDesc(users: User[]): User[] {
  return [...users].sort((a, b) => b.age - a.age);
}

export function calculateAverageAge(users: User[]): number {
  if (users.length === 0) return 0;
  const totalAge = users.reduce((acc, u) => acc + u.age, 0);
  return totalAge / users.length;
}

export function runPartieBonus(): void {
  console.log(" PARTIE BONUS \n");

  const data: User[] = [
    { name: "Alice", age: 25, country: "France" },
    { name: "Bob", age: 15, country: "France" },
    { name: "Charlie", age: 30, country: "Spain" },
    { name: "Diana", age: 22, country: "France" },
  ];

  console.log("1️ Récupérer les adultes français");
  const frenchAdults = getFrenchAdults(data);
  console.log("   Résultat:", frenchAdults, "\n");

  console.log("2️ Extraire leurs noms");
  const names = extractNames(frenchAdults);
  console.log("   Résultat:", names, "\n");

  console.log("3️ Trier par âge décroissant");
  const sorted = sortByAgeDesc(frenchAdults);
  console.log("   Résultat:", sorted, "\n");

  console.log("4️ Calculer la moyenne d'âge");
  const averageAge = calculateAverageAge(frenchAdults);
  console.log("5 Résultat:", averageAge, "\n");

}