// Nommenclature en JS
// Camel Case (variables, fonctions) ==> Ex: monAge
// Pascal Case (Constantes) ==> Ex: MONAGE
// Snacke Case (variables, fonction) ==> Ex: mon_age
// Kebab case (url) ==> Ex: mon-age

// JS -> camelcase

// Types primitifs (7 types)
// Number -> Nombres entiers et flottant. Ex: 14, 1.5
// String -> Chaines de caracteres. Ex: John, Bonjour
// boolean -> 2 valeurs contraires. Ex: true, false
// undefined -> variable sans valeur. Ex: let age;
// null -> la valeur est nulle. Ex: let age = null
// Symbol
// BigInt

// Autres types en JS
// Function
// Objet
// Array

// Declaration de variable
// let -> variables dont la valeur peut changer au cours de l'execution du programmme
// const -> variables dont le valeur ne change pas au cours de l'execution du programme

// Exemples de declaration de variable
// Number
// let monAge = 15;

// String
// let myName = "John";

// boolean
// let response = true;

// undefined
// let age;

// null
// let notes = null;

// Exemple de declaration de constantes
// const PI = 3.1415;

// Verification du type des variables
// console.log(typeof age);

// Operateurs en JS
// Arithmetiques
// Addition, soustraction, multiplication et division
// console.log(3 - 5);

// Modulo
// console.log(33 % 2);

// Comparaison
// console.log(typeof monAge === typeof myName);
// type + valeur => String + valeur === Number + valeur

// console.log(2 !== "2");

// let level = "Bac";
// let text = "Aujourd'hui";
// let text2 = "Aujourd'hui";
// let text3 = 'Aujourd\'hui nous sommes le "27 Janvier 2026"';
// let text4 = `Aujourd'hui nous sommes le "27 Janvier 2026"`;

// Concatenation
// Je suis John et j'ai 15 ans
// const presentation = "Je suis " + myName + " et j'ai " + monAge + " ans";
// console.log(presentation);

// Interpolation
// const presentation2 = `Je suis ${myName} et j'ai ${monAge} ans`;
// console.log(presentation2);

// console.log(`Votre age est: ${2026 - 1990}`);

// Methodes natives du JS
// alert -> Afficher une boite de dialogue a l'utilisateur
// prompt -> Demander une valeur a l'utilisateur

// const age = Number(prompt("Entrer votre age"));
// console.log(age);
// console.log(typeof age);

// Structure conditionnelle switch
// let day = prompt("Entrer un jour valide !").trim().toLowerCase();
// console.log(day);

// switch (day) {
//   case "lundi":
//     console.log("Cours de Git");
//     break;
//   case "mardi":
//     console.log("Cours d' Algorithmique et JavaScript");
//     break;
//   case "mercredi":
//     console.log("Cours de Git");
//     break;
//   case "jeudi":
//     console.log("Cours d' Algorithmique et JavaScript");
//     break;
//   case "vendredi":
//     console.log("Journee d'apprentissage personnel'");
//     break;
//   case "samedi":
//     console.log("Journee chill");
//     break;
//   case "dimanche":
//     console.log("Repos total");
//     break;
//   default:
//     console.log("Entrer un jour valide");
//     break;
// }

// Boucles en JS
// While
// let i = 0;
// while (i <= 10) {
//   console.log(`Bonjour les gens ${i}`);
//   i++;
// }

// for
// const num = Number(prompt("Entrer le nombre a multiplier").trim());
// for (let i = 1; i <= 12; i++) {
//   console.log(`${i} * ${num} = ${i * num}`);
// }

// do...while
// let username = myName();

// let code;
// let i = 0;
// let essaies = 0;
// do {
//   // Demande de saisie du code d'acces
//   code = Number(prompt("Entrer le code d'acces"));

//   // Verification du code d'acces
//   if (code !== 2026) {
//     alert("Veuillez renseigner le bon code d'acces");

//     // Affectation du nombre d'essaies restants
//     essaies = 1 - i;

//     // Affichage du nombre d'essaies restant
//     if (essaies !== 0) {
//       alert(`Il vous reste ${essaies} tentative(s) !`);
//     } else {
//       // Fin du programme en cas d'echec de connexion
//       alert("Echec de connexion, fin du programme");
//     }
//   }
//   i++;
// } while (code !== 2026 && i < 1);

// if (code === 2026) {
//   alert(`Bienvenue ${username} dans le jeu !`);
// }

// Fonction en JS
// function myName() {
//   let name = prompt("Entrer votre nom").trim().toLowerCase();
//   return name;
// }

// const myName = function myName() {
//   let name = prompt("Entrer votre nom").trim().toLowerCase();
//   return name;
// };
// const username = myName();
// alert(`Bienvenue ${username} dans le jeu !`);

// const myName = () => {
//   let name = prompt("Entrer votre nom").trim().toLowerCase();
//   return name;
// };

// const username = myName();
// alert(`Bienvenue ${username} dans le jeu !`);

// Callback
// const welcome = () => {
//   alert("Bienvenu(e) dans le jeu !");
//   const userName = prompt("Veuillez entrer votre nom !").toLowerCase().trim();
//   return userName;
// };

// const game = (cb) => {
//   const userName = cb();
//   prompt(`${userName}, veuillez selectionner le niveau de difficulte du jeu !`);
// };

// moyenne(somme);

// Array
// const notes = [12, 15, 9, 14, 10, 8, 18];

// console.log(notes.length)
// console.log(Array.isArray(notes));
// notes[0] = 12;
// notes[1] = 15;
// notes[2] = 9;
// console.log(notes[2]);

// for (let i = 0; i < notes.length; i++) {
//   console.log(notes[i]);
// }

// const notes = [];
// let numberNote = 0;

// const numberNotes = () => {
//   const numberNotes = Number(
//     prompt("Combien de notes voulez-vous renseigner ?"),
//   ); // 2

//   for (let i = 0; i < numberNotes; i++) {
//     const note = Number(prompt("Veuillez entrer une note"));
//     notes[i] = note;
//   }
//   numberNote = notes.length;
//   alert(`Voici les notes que vous avez entrer ${notes}`);
//   return notes;
// };

// const somme = (fn) => {
//   const notes = fn();
//   let somme = 0;
//   for (let i = 0; i < notes.length; i++) {
//     somme += notes[i]; // somme = somme + notes[i]
//   }
//   alert(`La somme des notes que vous avez renseigne est : ${somme}`);
//   return somme;
// };

// const sommeNote = somme(numberNotes);

// const moyenne = (fn, totalNote) => {
//   const somme = fn;
//   const moyenne = somme / totalNote;
//   alert(`La moyenne de cet eleve est: ${moyenne}`);
// };

// moyenne(sommeNote, numberNote);

// const notes = [12, 15, 18, 19.5, 20];
// const student = ["John", "Jane", "Jack", "Jill", "Joe"];

// from
// const copyNotes = Array.from(notes);
// copyNotes[0] = 7
// console.log(copyNotes);
// console.log(notes);

// map
// for (let i = 0; i < notes.length; i++) {
//   console.log(notes[i] * 2)
// }
// console.log(notes.map((note) => note - 2));

// filter
// const parite = (number) => {
//   // Ternaire
//   number % 2 === 0 ? true : false;
// };

// const pairNotes = notes.filter((note) => note % 2 !== 0);
// console.log(pairNotes);

// concat
// const school = student.concat(notes)
// console.log(school);

// reducer
// const totalNote = notes.reduce((acc, note) => acc + note, 0);
// console.log(totalNote);

// const student = {
//   nom: "John",
//   filiere: "DA",
//   notes: [12, 15, 16, 19],
//   sexe: "M",
// };
// student.age = 15;

// class Student {
//   #nom;
//   notes;
//   sexe;
//   filiere = "DA";
//   school = "VTIL";

//   constructor(notes, sexe) {
//     this.notes = notes;
//     this.sexe = sexe;
//   }

//   getName() {
//     return this.#nom;
//   }

//   setName(name) {
//     this.#nom = name;
//   }
// }

// const dave = new Student("Dave", [8, 6, 10, 12], "M");
// const prisca = new Student("Prisca", [12, 14, 10, 8], "F");

// dave.setName("Dave");
// console.log(dave.moyenne());

// console.log(dave);
// console.log(prisca);

// DOM

// const numberNotes = () => {
//   const numberNotes = Number(
//     prompt("Combien de notes voulez-vous renseigner ?"),
//   ); // 2

//   for (let i = 0; i < numberNotes; i++) {
//     const note = Number(prompt("Veuillez entrer une note"));
//     notes[i] = note;
//   }
//   numberNote = notes.length;
//   alert(`Voici les notes que vous avez entrer ${notes}`);
//   return notes;
// };

const h1 = document.querySelector("h1");
const lis = document.querySelectorAll("li").forEach((li) => {
  li.style.listStyle = "none";
  li.style.color = "white";
  li.style.fontSize = "30px";
});

setInterval(() => {
  h1.style.color === "white"
    ? (h1.style.color = "gold")
    : (h1.style.color = "white");
}, 1000);

const form = document.querySelector("form");
const inputNote = document.querySelector("#notes");
const div = document.querySelector(".notes");
const notes = [];

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const inputNoteValue = inputNote.value;

  for (let i = 0; i < inputNoteValue; i++) {
    const element = document.createElement("div");
    element.style.height = "50px";
    element.style.width = "50px";
    element.style.backgroundColor = "red";
    element.style.margin = "10px";
    div.append(element);
  }
});
