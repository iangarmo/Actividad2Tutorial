import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-side-option',
  imports: [CommonModule, RouterModule],
  templateUrl: './side-option.html',
  styleUrl: './side-option.css',
})
export class SideOption {
  @Input() menu_option_v: string="";
  menu_estado_v = "opcion-normal-v";

  toggle_estado(){ //Iba a hacer que cambiará el color del menú según en la opción en la que estabas pero no me dio tiempo
    if (this.menu_estado_v == "opcion-normal-v") {
      this.menu_estado_v="opcion-highlighted-v";
    } else {
      this.menu_estado_v="opcion-normal-v";
    }
  }
}
