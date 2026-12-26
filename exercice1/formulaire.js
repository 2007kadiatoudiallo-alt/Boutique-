"use strict";
const formulaire = document.querySelector("#commande");
formulaire?.addEventListener("submit", (evenement) => {
    evenement.preventDefault(); // empêche le rechargement de la page
    const donnees = new FormData(formulaire);
    const quantite = Number(donnees.get("quantite")); // FormData renvoie du texte : on convertit
    console.log(quantite);
});
