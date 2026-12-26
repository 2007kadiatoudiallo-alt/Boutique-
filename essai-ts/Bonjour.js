"use strict";
function ajouterlivraison(prix) {
    return prix + 2000;
}
const Boubou = { nom: "Boubou brodé", prix: 25000 };
console.log(`${Boubou.nom} livré : ${ajouterlivraison(Boubou.prix)} F CFA`);
async function chargerProduits() {
    try {
        const reponse = await fetch("https://dummyjson.com/products?limit=5");
        if (!reponse.ok)
            throw new Error(`Erreur HTTP ${reponse.status}`);
        const donnees = (await reponse.json());
        return donnees.products;
    }
    catch (erreur) {
        console.error("Chargement impossible :", erreur);
        return [];
    }
}
