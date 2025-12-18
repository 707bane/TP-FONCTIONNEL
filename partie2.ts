// PARTIE 2 — Immutabilité

type Student = {
  name: string;
  grade: number;
};

export function updateGrade(student: Student, newGrade: number): Student {
  return { ...student, grade: newGrade };
}

export function runPartie2(): void {
  console.log(" PARTIE 2 — Immutabilité \n");

  const student: Student = { name: "Léo", grade: 14 };
  console.log("Étudiant original:", student);

  const updatedStudent = updateGrade(student, 18);
  console.log("Après updateGrade(student, 18):");
  console.log("  → student original:", student);
  console.log("  → updatedStudent:", updatedStudent);

  console.log("\n L'objet original n'a PAS été modifié !");
  console.log(" Principe : On crée un NOUVEL objet au lieu de modifier l'existant\n");
}