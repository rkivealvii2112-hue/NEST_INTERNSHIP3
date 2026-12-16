import { Component, OnInit, signal } from '@angular/core';
import { Api } from '../api';

@Component({
  imports: [],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product implements OnInit {
  cards = signal<any[]>([]);

  constructor(private apiService: Api) {}

  ngOnInit() {
    this.apiService.getProducts().subscribe((res) => {
      this.cards.set(res);
    });
  }
}