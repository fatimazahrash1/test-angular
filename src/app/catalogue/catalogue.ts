import { Component, signal, inject } from '@angular/core';
import { Produit } from '../models/produit.model';
import { ProduitCard } from '../produit-card/produit-card';
import { PanierService } from '../services/panier';

@Component({
  selector: 'app-catalogue',
  standalone: true,
  imports: [ProduitCard],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.css',
})
export class Catalogue {
  panierService = inject(PanierService);

  produits = signal<Produit[]>([
    { id: 1, nom: 'Casque audio', prix: 299 },
    { id: 2, nom: 'Souris sans fil', prix: 120 },
    { id: 3, nom: 'Clavier mécanique', prix: 380 },
    { id: 4, nom: 'Tapis de souris', prix: 60 },
  ]);

  onProduitAjoute(produit: Produit) {
    this.panierService.ajouter(produit);
  }
}