import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SideOption } from './side-option/side-option';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, SideOption, RouterModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
  exportAs: 'appSideBar'
})
export class Sidebar {
  visibilidad =  signal('menu_side_oculto');

  cambiarVisibilidad(cambio: string) {
    this.visibilidad.update(() => cambio);
  }

}
