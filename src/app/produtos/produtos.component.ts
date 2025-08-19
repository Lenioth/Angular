import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-produtos',
  templateUrl: './produtos.component.html',
  styleUrls: ['./produtos.component.css'],
  standalone: true,
  imports: [CommonModule], // <--- aqui!
})
export class ProdutosComponent {
  produtos = [
    { nome: 'Teclado', preco: 150 },
    { nome: 'Mouse', preco: 80 },
    { nome: 'Monitor', preco: 1200 },
  ];

  adicionarProduto() {
    this.produtos.push({ nome: 'Novo Produto', preco: 200 });
  }
}
