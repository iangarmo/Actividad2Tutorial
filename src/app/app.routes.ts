import { Routes } from '@angular/router';
import { Pag1 } from './pag1/pag1';
import { ContHomePage } from './cont-home-page/cont-home-page';
import { Pag6 } from './pag6/pag6';
import { Pag5 } from './pag5/pag5';
import { Pag4 } from './pag4/pag4';
import { Pag3 } from './pag3/pag3';
import { Pag2 } from './pag2/pag2';

export const routes: Routes = [
    {path: '' , component: ContHomePage },
    {path: 'pag1' , component: Pag1},
    {path: 'pag2' , component: Pag2},
    {path: 'pag3' , component: Pag3},
    {path: 'pag4' , component: Pag4},
    {path: 'pag5' , component: Pag5},
    {path: 'pag6' , component: Pag6}
];
