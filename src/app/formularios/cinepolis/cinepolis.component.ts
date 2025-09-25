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

  valorTotal: number = 0;
  resultadoMensaje: string = '';

  procesar(): void {
    const precioBoleta = 12;
    let subtotal = this.cantidadBoletas * precioBoleta;

    if (this.cantidadBoletas > (this.cantidadCompradores * 7)) {
        this.resultadoMensaje = "No se puede vender más de 7 boletos por persona.";
        this.valorTotal = 0;
        return;
    }

    if (this.cantidadBoletas > 5) {
      subtotal *= 0.85;
    } else if (this.cantidadBoletas >= 3) {
      subtotal *= 0.90;
    }

    if (this.usaCineco) {
      subtotal *= 0.90;
    }

    this.valorTotal = subtotal;
    this.resultadoMensaje = `${this.nombre}, el precio a pagar es:`;
  }
}
