// PARTIE 5 — Autres fonctions de liste

type User = {
  name: string;
  age: number;
};

type UserWithHobbies = {
  name: string;
  hobbies: string[];
};

export function findFirstAdult(users: User[]): User | undefined {
  return users.find((u) => u.age >= 18);
}

export function hasMinor(users: User[]): boolean {
  return users.some((u) => u.age < 18);
}

export function allAbove10(users: User[]): boolean {
  return users.every((u) => u.age > 10);
}

export function extractNames(users: User[]): string[] {
  return users.map((u) => u.name);
}

export function getAllHobbies(users: UserWithHobbies[]): string[] {
  return users.flatMap((u) => u.hobbies);
}

export function sortByAge(users: User[]): User[] {
  return [...users].sort((a, b) => a.age - b.age);
}

export function getYoungest(users: User[], n: number): User[] {
  return sortByAge(users).slice(0, n);
}

export function runPartie5(): void {
  console.log("PARTIE 5 — Autres fonctions de liste \n");

  const users: User[] = [
    { name: "Alice", age: 25 },
    { name: "Bob", age: 15 },
    { name: "Charlie", age: 30 },
    { name: "Diana", age: 17 },
  ];

  console.log("Exercice 5.1 : find()");
  const firstAdult = findFirstAdult(users);
  console.log("  Premier utilisateur majeur:", firstAdult, "\n");

  console.log("Exercice 5.2 : some() / every()");
  console.log("  Y a-t-il au moins un mineur ?", hasMinor(users));
  console.log("  Tous ont plus de 10 ans ?", allAbove10(users), "\n");

  console.log("Exercice 5.3 : map() / includes()");
  const names = extractNames(users);
  console.log("  Noms extraits:", names);
  console.log("  Alice est présente ?", names.includes("Alice"));
  console.log("  Eve est présente ?", names.includes("Eve"), "\n");

  console.log("Exercice 5.4 : flatMap()");
  const usersWithHobbies: UserWithHobbies[] = [
    { name: "Alice", hobbies: ["climbing", "yoga"] },
    { name: "Bob", hobbies: ["gaming"] },
    { name: "Charlie", hobbies: ["reading", "hiking"] },
  ];
  const allHobbies = getAllHobbies(usersWithHobbies);
  console.log("  Tous les hobbies:", allHobbies, "\n");

  console.log("Exercice 5.5 : sort() / slice()");
  const twoYoungest = getYoungest(users, 2);
  console.log("  2 plus jeunes:", twoYoungest, "\n");
}