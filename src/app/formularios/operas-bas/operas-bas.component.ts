import { Component } from '@angular/core';

@Component({
  selector: 'app-operas-bas',
  standalone: false,
  templateUrl: './operas-bas.component.html',
  styleUrl: './operas-bas.component.css'
})
export class OperasBasComponent {
  num1: string = "";
  num2: string = "";
  res: string = "";
  operacion: string = "suma";

  calcular(): void {
    let n1 = Number(this.num1);
    let n2 = Number(this.num2);

    if (this.operacion === "suma") {
      this.res = (n1 + n2).toString();
    } else if (this.operacion === "resta") {
      this.res = (n1 - n2).toString();
    } else if (this.operacion === "multiplicar") {
      this.res = (n1 * n2).toString();
    } else if (this.operacion === "dividir") {
      this.res =  (n1 / n2).toString() ;
    }
  }
}
