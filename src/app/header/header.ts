import { Component, AfterViewInit, ElementRef, ViewChild, Output, EventEmitter } from '@angular/core';
import { GradText } from './grad-text/grad-text';
import { SectMenu } from './sect-menu/sect-menu';
import { Logo } from './logo/logo';
import {RouterModule} from '@angular/router'

@Component({
  selector: 'app-header',
  imports: [GradText, SectMenu, Logo, RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements AfterViewInit{
  @ViewChild('observado') observado!: ElementRef; //Busca elemento de etiqueta 'observado' en HTML
  @Output() salirViewport = new EventEmitter<string>();

  ngAfterViewInit() {
    const observer =new IntersectionObserver( //Un observador que mide la intersection de Header con el ViewPort
      ([entry]) => { //Se observa el array de entradas que crea Angular sobre la visibilidad de Header (visible o no, porcentaje visible, etc)
        if (entry.intersectionRatio === 0) {
          // Header ha salido por completo del Viewport
          this.salirViewport.emit('menu_side_visible'); //Se emite un evento que da como output la clase CSS que se quiere aplicar
        } else {
          // Header es parcial o totalmente visible
          this.salirViewport.emit('menu_side_oculto');
        }
      },
      {
        threshold: [0, 1], //intersectionRatio toma valores entre 0 y 1 siendo 1 si Header está completamente visible y 0 lo contrario
      }
    );
    observer.observe(this.observado.nativeElement); //El obsservador definido va actuar sobre el elemento HTML obervado que definimos antes.
  }
}
