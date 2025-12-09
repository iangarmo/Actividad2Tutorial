import { Component, signal, AfterViewInit, ViewChild } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { Header } from './header/header';
import { Sidebar } from './sidebar/sidebar';
import { Logo } from './header/logo/logo';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Sidebar, RouterModule, Logo],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements AfterViewInit {
  protected readonly title = signal('angular-tutorial');

  @ViewChild(Header) header!: Header; //Usa etiqueta header para usar las funciones (salirViewport()) echas en Header.ts
  @ViewChild(Sidebar) sidebar!: Sidebar; //Usa etiqueta sidebar para aplicar en Sidebar.ts los cambios hechos con las funciones de Header.

  ngAfterViewInit() {
    this.header.salirViewport.subscribe((visibilidad: string) => {
      this.sidebar.cambiarVisibilidad(visibilidad);
    })
  }
}
