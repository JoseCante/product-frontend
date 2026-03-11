import { Component, signal } from '@angular/core';
import { Product } from '../../models/product';
import { CurrencyPipe, DecimalPipe } from '@angular/common';


@Component({
  selector: 'app-product-list',
  imports: [CurrencyPipe, DecimalPipe],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {

  protected products = signal<Product[]>([
    {
      code: 1,
      name: "Computador",
      price:2600000,
      imageUrl: 'https://i5.walmartimages.com/asr/abdf9b43-4a57-4e18-8627-9552e135d925.9f75fcaf168c32a34b27dd87d1b0e422.png'
    },
    {
      code: 2,
      name: "Mouse",
      price: 150000,
      
    },
    {
      code: 3,
      name: "Monitor",
      price: 750000,
      
    }
  ]);
  onSearch(){
    this.products.set([]);
  }
}
