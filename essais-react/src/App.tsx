// function App() {
// return (
// <main>
// <h1>Mes essais React</h1>
// </main>
// );
// }
// export default App;

// import { Essai } from "./components/Essai.tsx"; // en haut du fichier
// <Essai /> 


// import { Bienvenue } from "./components/Bienvenue.tsx";
// function App() {
// return (
// <main>
// <h1>Mes essais React</h1>
// <Bienvenue prenom="Awa" />
// <Bienvenue prenom="Moussa" />
// </main>
// );
// }
// export default App;



// {/* <bienvenue /> */}

// import { Fiche } from "./components/Fiche.tsx";
// <Fiche nom="Sac en wax" prix={9500} /> 

// import { Badge } from "./components/Badge.tsx";
// <Badge texte="Nouveau" /> // couleur absente : le bleu par défaut
// <Badge texte="Promo" couleur="crimson" /> // couleur fournie : rouge

// import { CarteProduit } from "./components/CarteProduit.tsx";
// import { catalogue } from "./catalogue.ts";
// <CarteProduit produit={catalogue[0]} />

// {/* <CarteProduit />


// <CarteProduit produit={catalogue[0]}
// prix={3} />


// <CarteProduit produit=
// {catalogue[0].nom} /> */}


// <CarteProduit 

// <div className="grille">
// {catalogue.map((produit) => (
// <CarteProduit key={produit.id} produit={produit} />
// ))}
// </div>


// import { Catalogue } from "./components/Catalogue.tsx";
// <Catalogue produits={catalogue} /> // les six cartes
// <Catalogue produits={[]} /> // un tableau vide : le message



// import { InfoPanier } from "./components/InfoPanier.tsx";
// <InfoPanier nombreArticles={0} /> // affiche « Votre panier est vide. » puis « Panier : 0
// article(s) »
// <InfoPanier nombreArticles={3} /> // affiche seulement « Panier : 3 article(s) »


// import { useState } from "react";
// import { CarteProduit } from "./components/CarteProduit.tsx";
// import { catalogue } from "./catalogue.ts";
// import { formatPrix } from "./outils.ts";
// import { ajouterAuPanier, nombreArticles, totalPanier } from "./panier.ts";
// import type { LignePanier, Produit } from "./types.ts";
// function App() {
// const [panier, setPanier] = useState<LignePanier[]>([]);
// function ajouter(produit: Produit): void {
// setPanier(ajouterAuPanier(panier, produit));
// }
// const total = totalPanier(panier);
// return (
// <main>
// <h1>Ma mini-Boutique</h1>
// <p>Panier : {nombreArticles(panier)} article(s), total : {formatPrix(total)}</p>
// <div className="grille">
// {catalogue.map((produit) => (
// <CarteProduit key={produit.id} produit={produit} onAjouter={ajouter} />
// ))}
// </div>
// </main>
// );
// }
// export default App;

import { useState } from "react";
import { CarteProduit } from "./components/CarteProduit.tsx";
import { catalogue } from "./catalogue.ts";
import { formatPrix } from "./outils.ts";
import { ajouterAuPanier, nombreArticles, totalPanier } from "./panier.ts";
import type { LignePanier, Produit } from "./types.ts";
import { Bienvenue } from "./components/Bienvenue.tsx";
function App() {
const [panier, setPanier] = useState<LignePanier[]>([]);
function ajouter(produit: Produit): void {
setPanier(ajouterAuPanier(panier, produit));
}
const total = totalPanier(panier);
return (
<main>
<h1>Mes essais React</h1>
<p>Panier : {nombreArticles(panier)} article(s), total : {formatPrix(total)}</p>
<div className="grille">
{catalogue.map((produit) => (
<CarteProduit key={produit.id} produit={produit} onAjouter={ajouter} />
))}
</div>
<Bienvenue prenom={"awa"}  nom={"Diop"} age={25}  />
</main>
);
}
export default App;

