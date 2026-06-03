import { Routes } from '@angular/router';

import { Etiqueta } from './etiqueta-pt/etiqueta';
import { EtiquetaTrazabilidadComponent } from './etiqueta-trazabilidad/etiqueta-trazabilidad.component';
import { ReimpresionTrabzabilidadComponent } from './reimpresion-trabzabilidad/reimpresion-trabzabilidad.component';

export const routes: Routes = [
    { path: '', redirectTo: 'etiqueta/pt', pathMatch: 'full' },
    { path: 'etiqueta/pt', component: Etiqueta }, //etiqueta de producto terminado
    { path: 'etiqueta/trazabilidad', component: EtiquetaTrazabilidadComponent }, //etiqueta de trazabilidad
    { path: 'reimpresion/trazabilidad', component: ReimpresionTrabzabilidadComponent }, //reimpresión de etiqueta de trazabilidad
    { path: '**', redirectTo: 'etiqueta/pt' }
];
