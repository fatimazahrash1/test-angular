import { Injectable, signal, computed } from '@angular/core';
import { Produit } from '../models/produit.model';

export interface LignePanier {
  produit: Produit;
  quantite: number;
}

@Injectable({
  providedIn: 'root',
})
export class PanierService {
  private itemsSignal = signal<LignePanier[]>([]);

  items = this.itemsSignal.asReadonly();

  sommeProduits = computed(() =>
    this.itemsSignal().reduce((total, ligne) => total + ligne.quantite, 0)
  );

  sommeHt = computed(() =>
    this.itemsSignal().reduce(
      (total, ligne) => total + ligne.produit.prix * ligne.quantite,
      0
    )
  );

  // Signal dérivé à partir d'un autre computed (TVA 20 %)
  sommeTtc = computed(() => Number((this.sommeHt() * 1.2).toFixed(2)));

  ajouter(produit: Produit) {
    this.itemsSignal.update((lignes) => {
      const existante = lignes.find((l) => l.produit.id === produit.id);
      if (existante) {
        return lignes.map((l) =>
          l.produit.id === produit.id ? { ...l, quantite: l.quantite + 1 } : l
        );
      }
      return [...lignes, { produit, quantite: 1 }];
    });
  }

  retirer(produitId: number) {
    this.itemsSignal.update((lignes) =>
      lignes.filter((l) => l.produit.id !== produitId)
    );
  }

  ajouterPushPiege(produit: Produit) {
    this.itemsSignal().push({ produit, quantite: 1 });
  }

  vider() {
    this.itemsSignal.set([]);
  }
}