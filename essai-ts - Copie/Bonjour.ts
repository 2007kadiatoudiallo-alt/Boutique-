// type Produit = { nom: string; prix: number };
// function ajouterlivraison(prix: number): number {
// return prix + 2000;
// }
// const Boubou: Produit = { nom: "Boubou brodé", prix: 25000 };
// console.log(`${Boubou.nom} livré : ${ajouterlivraison(Boubou.prix)} F CFA`);


// let prix: number = 25000;
// prix = "gratuit";

// let nom: string = "Boubou brodé";
// let prix: number = 25000; // entiers et décimaux : tout est number
// let enStock: boolean = true;


// function prixTTC(prix: number, tauxTVA: number): number {
// return Math.round(prix * (1 + tauxTVA));
// }
// prixTTC(25000, 0.18); 
// prixTTC("25000", 0.18); 
// prixTTC(25000);


// // valeur par défaut : le paramètre devient facultatif, son type est deviné
// function prixTTC(prix: number, tauxTVA = 0.18): number {
// return Math.round(prix * (1 + tauxTVA));
// }
// // paramètre facultatif : on ajoute ? après son nom
// function saluer(nom: string, titre?: string): string {
// return titre ? `Bonjour ${titre} ${nom}` : `Bonjour ${nom}`;
// }
// // fonction qui ne renvoie rien : void
// function afficherMessage(message: string): void {
// console.log(message);
// }
// // fonction fléchée
// const doubler = (n: number): number => n * 2;


// const tailles: string[] = ["S", "M", "L"];
// tailles.push("XL"); 
// tailles.push(42);


// type Produit = {
// readonly id: number; // readonly : ne peut plus être modifié après la création
// nom: string;
// prix: number;
// stock: number;
// image?: string; // ? : facultatif, peut être absent
// };
// const boubou: Produit = { id: 1, nom: "Boubou brodé", prix: 25000, stock: 8 };
// boubou.prix = 22000; // OK
// boubou.id = 2; // erreur : id est en lecture seule
// boubou.pirx; // erreur TS2339 : Property 'pirx' does not exist on type 'Produit'.
// const sac: Produit = { id: 2, nom: "Sac en wax" };



// const catalogue: Produit[] = [
// { id: 1, nom: "Boubou brodé", prix: 25000, stock: 8 },
// { id: 2, nom: "Sac en wax", prix: 9500, stock: 4 },
// ];


// type Categorie = "vetements" | "chaussures" | "accessoires" | "maison";
// let c: Categorie = "vetements"; // VS Code propose les 4 valeurs
// c = "voitures"; 



// const produits: Produit[] = [{ id: 1, nom: "Boubou brodé", prix: 25000, stock: 8 }];
// const trouve = produits.find((p) => p.prix > 50000); // type : Produit | undefined
// trouve.nom; 



// if (trouve) {
// console.log(trouve.nom); // 1. vérifier avec if : dans ce bloc, trouve existe
// }
// console.log(trouve?.nom); // 2. ?. : renvoie undefined au lieu de planter
// const nom = trouve?.nom ?? "aucun produit";



// const bouton = document.querySelector("#ajouter");
// bouton.addEventListener("click", ajouter);



// const bouton = document.querySelector("#ajouter");
// if (!bouton) {
// throw new Error("Bouton #ajouter introuvable : vérifiez l'id dans index.html");
// }
// bouton.addEventListener("click", ajouter);


// const champ = document.querySelector("#quantite");
// if (champ) {
// champ.value; // erreur TS2339 : Property 'value' does not exist on type 'Element'.
// }



// const champ = document.querySelector<HTMLInputElement>("#quantite");
// if (champ) {
// champ.value; // OK : un HTMLInputElement a bien une value
// }



// const champ = document.querySelector<HTMLInputElement>("#prix");
// if (champ) {
// const prix: number = champ.value; // erreur : Type 'string' is not assignable to type
// 'number'.
// const prixOk: number = Number(champ.value); // OK : on convertit explicitement
// }


// const bouton = document.querySelector<HTMLButtonElement>("#ajouter");
// bouton?.addEventListener("click", (evenement) => {
// console.log(`Clic à ${evenement.clientX} px du bord gauche, ${evenement.clientY} px du haut`);
// });



// const formulaire = document.querySelector<HTMLFormElement>("#commande");
// formulaire?.addEventListener("submit", (evenement) => {
// evenement.preventDefault(); // empêche le rechargement de la page
// const donnees = new FormData(formulaire);
// const quantite = Number(donnees.get("quantite")); // FormData renvoie du texte : on convertit
// console.log(quantite);
// });



// champ.addEventListener("input", (evenement) => {
// console.log(evenement.target.value); // ce que l'utilisateur vient de taper
// });


// champ?.addEventListener("input", (evenement) => {
// console.log(evenement.target.value);
// // erreur TS18047 : 'evenement.target' is possibly 'null'.
// // erreur TS2339 : Property 'value' does not exist on type 'EventTarget'.
// });



// champ?.addEventListener("input", (evenement) => {
// const cible = evenement.target;
// if (cible instanceof HTMLInputElement) { // « si la cible est bien un champ de saisie »
// console.log(cible.value); // OK : dans ce bloc, TypeScript sait que c'est un
// input
// }
// });



// const grille = document.querySelector<HTMLDivElement>("#catalogue");
// grille?.addEventListener("click", (evenement) => {
// if (evenement.target instanceof HTMLButtonElement) { // on a cliqué sur un bouton de la grille
// console.log("Bouton cliqué :", evenement.target.textContent);
// }
// });



// const bouton = document.createElement("button"); // TypeScript sait que c'est un
// HTMLButtonElement
// bouton.textContent = "Ajouter au panier";
// bouton.disabled = true; // OK : un bouton a bien disabled
// const carte = document.createElement("article");
// carte.className = "carte";
// carte.append(bouton);



// const zone = document.querySelector<HTMLDivElement>("#catalogue");
// if (!zone) throw new Error("#catalogue introuvable");
// zone.textContent = "OK"; // OK
// function afficher(): void {
// zone.textContent = "..."; // erreur TS18047 : 'zone' is possibly 'null'.
// }




// function trouver<T extends HTMLElement>(selecteur: string): T {
// const element = document.querySelector<T>(selecteur);
// if (!element) {
// throw new Error(`Élément ${selecteur} introuvable : vérifiez index.html`);
// }
// return element;
// }
// const zone = trouver<HTMLDivElement>("#catalogue"); // zone : HTMLDivElement, jamais null
// function afficher(): void {
// zone.textContent = "..."; // OK
// }



// function trouver(selecteur: string): HTMLDivElement {
// const element = document.querySelector<HTMLDivElement>(selecteur);
// if (!element) {
// throw new Error(`Élément ${selecteur} introuvable : vérifiez index.html`);
// }
// return element;
// }




// const produit: Produit = { id: 1, nom: "Boubou brodé", prix: 25000, stock: 8 };
// // au lieu de : const nom = produit.nom; const prix = produit.prix;
// const { nom, prix } = produit; // nom : string, prix : number
// const [premiere, deuxieme] = ["rouge", "vert"]; 



// const panier = ["boubou"];
// const nouveauPanier = [...panier, "sandales"]; // copie + ajout ; panier n'a pas changé
// const enPromo: Produit = { ...produit, prix: 22000 };




// const produits: Produit[] = [
// { id: 1, nom: "Boubou brodé", prix: 25000, stock: 8 },
// { id: 2, nom: "Sac en wax", prix: 9500, stock: 4 },
// { id: 3, nom: "Panier tressé", prix: 6000, stock: 0 },
// ];
// // map : transformer chaque élément (ici, garder seulement le nom)
// const noms = produits.map((p) => p.nom); // string[]
// // filter : garder certains éléments (ici, ceux en stock)
// const disponibles = produits.filter((p) => p.stock > 0); // Produit[]
// // reduce : tout résumer en une seule valeur (ici, la valeur du stock)
// const valeurStock = produits.reduce((total, p) => total + p.prix * p.stock, 0);




// const valeurStock = produits.reduce((total, p) => total + p.prix * p.stock, 0);



// let valeurStock = 0; // la valeur de départ
// for (const p of produits) {
// valeurStock = valeurStock + p.prix * p.stock; // le calcul de chaque tour
// }



// export type Produit = { readonly id: number; nom: string; prix: number; stock: number };
// // outils.ts
// export function formatPrix(montant: number): string {
// return `${montant} F CFA`;
// }
// // main.ts
// import type { Produit } from "./types.ts"; // un type s'importe avec « import type »
// import { formatPrix } from "./outils.ts"; 




// type ProduitApi = { id: number; title: string; price: number };
// type ReponseProduits = { products: ProduitApi[] };
// async function chargerProduits(): Promise<ProduitApi[]> {
// try {
// const reponse = await fetch("https://dummyjson.com/products?limit=5");
// if (!reponse.ok) throw new Error(`Erreur HTTP ${reponse.status}`);
// const donnees = (await reponse.json()) as ReponseProduits;
// return donnees.products;
// } catch (erreur) {
// console.error("Chargement impossible :", erreur);
// return [];
// }
// }




