import { Component } from '@angular/core';
import { Banda, Resistencia } from './resistencia-objeto';

@Component({
  selector: 'app-resistencia',
  standalone: false,
  templateUrl: './resistencia.component.html',
  styleUrls: ['./resistencia.component.css']
})
export class ResistenciaComponent {

  colores: Banda[] = [
    new Banda('Negro', 0),
    new Banda('Marrón', 1),
    new Banda('Rojo', 2),
    new Banda('Naranja', 3),
    new Banda('Amarillo', 4),
    new Banda('Verde', 5),
    new Banda('Azul', 6),
    new Banda('Violeta', 7),
    new Banda('Gris', 8),
    new Banda('Blanco', 9),
  ];

  tolerancias: Banda[] = [
    new Banda('Dorado', 5),
    new Banda('Plateado', 10),
  ];

  resistencia: Resistencia = new Resistencia();
  valorFinal: number = 0;
  valorMinimo: number = 0;
  valorMaximo: number = 0;

  constructor() {
    this.calcular();
  }

  actualizarBanda(banda: Banda, posicion: number) {
    this.resistencia.bandas[posicion] = banda;
  }

  actualizarTolerancia(tolerancia: Banda) {
    this.resistencia.tolerancia = tolerancia;
  }

  calcular() {
    this.valorFinal = this.resistencia.calcularValor();
    this.valorMinimo = this.resistencia.calcularMinimo();
    this.valorMaximo = this.resistencia.calcularMaximo();
  }

  getMultiplicador(i: number): number {
    return Math.pow(10, i);
  }
}