import { Component } from '@angular/core';
import { ProdutosComponent } from './produtos/produtos.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  standalone: true, // <--- Indica que é standalone
  imports: [ProdutosComponent], // <--- IMPORTAR o componente usado no template
})
export class AppComponent {
  title = 'minha-app';
}
