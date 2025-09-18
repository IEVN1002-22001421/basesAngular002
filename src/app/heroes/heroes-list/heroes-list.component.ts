import { Component, PipeTransform } from '@angular/core';
import { Heroes } from '../heroes';
import { pipe } from 'rxjs';
import { HeroesFilterPipe } from '../heroes-filter.pipe';
@Component({
  selector: 'app-heroeslist',
  standalone: false,
  templateUrl: './heroes-list.component.html',
})


export class HeroeslistComponent {

  listFilter:string = '';
  muestraImg:boolean = true;
  showImagen(){
    this.muestraImg =! this.muestraImg;
  }
  heroes:Heroes[] = [
  {
    "imagen":"https://dragonball-api.com/characters/goku_normal.webp",
    nombre:"goku",
    Descripcion:"Kakaroto",
    raza:"Saiyan",
    KI:60.000000
  },
  {
    "imagen":"https://dragonball-api.com/characters/vegeta_normal.webp",
    nombre:"vegeta",
    Descripcion:"vegeta",
    raza:"Saiyan",
    KI:54.000000
  },
  {
    "imagen":"https://dragonball-api.com/characters/picolo_normal.webp",
    nombre:"picolo",
    Descripcion:"Piccolo",
    raza:"Namekian",
    KI:2.000000
  },
  {
    "imagen":"https://dragonball-api.com/characters/bulma.webp",
    nombre:"bulma",
    Descripcion:"bulma",
    raza:"Humana",
    KI:0
  }
  ]
}
