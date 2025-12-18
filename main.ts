// MAIN - Point d'entrée du TP Fonctionnel

import { runPartie1 } from "./partie1";
import { runPartie2 } from "./partie2";
import { runPartie3 } from "./partie3";
import { runPartie4 } from "./partie4";
import { runPartie5 } from "./partie5";
import { runPartieBonus } from "./partieBonus";

function main(): void {
  console.log("\n");

  console.log("TP - INTRODUCTION AU FONCTIONNEL");
 
  console.log("\n");

  runPartie1();
  console.log("\n" + "=".repeat(60) + "\n");

  runPartie2();
  console.log("\n" + "=".repeat(60) + "\n");

  runPartie3();
  console.log("\n" + "=".repeat(60) + "\n");

  runPartie4();
  console.log("\n" + "=".repeat(60) + "\n");

  runPartie5();
  console.log("\n" + "=".repeat(60) + "\n");

  runPartieBonus();

}

main();