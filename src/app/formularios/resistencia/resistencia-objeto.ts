export class Banda {
  constructor(public nombre: string, public valor: number) {}
}

export class ResistenciaBase {
  bandas: Banda[] = [
    new Banda('Negro', 0),
    new Banda('Negro', 0),
    new Banda('Negro', 0)
  ];
  tolerancia: Banda = new Banda('Dorado', 5);

  calcularValor(): number {
    const dig1 = this.bandas[0].valor;
    const dig2 = this.bandas[1].valor;
    const mult = Math.pow(10, this.bandas[2].valor);
    return (dig1 * 10 + dig2) * mult;
  }

  calcularMinimo(): number {
    const valor = this.calcularValor();
    return valor - (valor * this.tolerancia.valor) / 100;
  }

  calcularMaximo(): number {
    const valor = this.calcularValor();
    return valor + (valor * this.tolerancia.valor) / 100;
  }
}

export class Resistencia extends ResistenciaBase {}
