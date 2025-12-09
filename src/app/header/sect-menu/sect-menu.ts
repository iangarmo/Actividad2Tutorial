import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header-sect-menu',
  imports: [CommonModule, RouterLink],
  templateUrl: './sect-menu.html',
  styleUrl: './sect-menu.css',
})
export class SectMenu {
  @Input() menu_option: string="";
  menu_estado = "opcion-normal";

  toggle_estado(){ //Iba a hacer que cambiará el color del menú según en la opción en la que estabas pero no me dio tiempo
    if (this.menu_estado == "opcion-normal") {
      this.menu_estado="opcion-highlighted";
    } else {
      this.menu_estado="opcion-normal";
    }
  } 
}
