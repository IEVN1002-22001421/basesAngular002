import { Component } from '@angular/core';

@Component({
  selector: 'app-cinepolis',
  standalone: false,
  templateUrl: './cinepolis.component.html',
  styleUrl: './cinepolis.component.css'
})
export class CinepolisComponent {
  nombre: string = '';
  cantidadCompradores: number = 0;
  cantidadBoletas: number = 0;
  usaCineco:boolean = false;

  valorTotal:number = 0;

  constructor() { }

  procesar(): void {
    const precioBoleta = 100;
    let subtotal = this.cantidadBoletas * precioBoleta;

    if (this.cantidadBoletas > 7) {
      alert("xd");
      this.valorTotal = 0;
      return;
    }


    if (this.cantidadBoletas > 5) {
      subtotal *= 0.85;
    } else if (this.cantidadBoletas >= 3 && this.cantidadBoletas <= 5) {
      subtotal *= 0.90;
    }

    if (this.usaCineco) {
      subtotal *= 0.90;
    }

    this.valorTotal = subtotal;
}
}
