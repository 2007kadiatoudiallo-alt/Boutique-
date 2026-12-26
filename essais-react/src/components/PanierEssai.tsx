import { useState } from "react";
import { catalogue } from "../catalogue.ts";
import type { LignePanier } from "../types.ts";
export function PanierEssai() {
const [panier, setPanier] = useState<LignePanier[]>([]);
const boubou = catalogue[0];
function ajouterJuste(): void {
setPanier([...panier, { produit: boubou, quantite: 1 }]); // un NOUVEAU tableau
}
return (
<div>
<p>{panier.length} ligne(s) dans le panier</p>
<button type="button" onClick={ajouterJuste}>Ajouter (juste)</button>
</div>
);
}