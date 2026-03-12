import { Component } from '@angular/core';
import { Etiqueta } from './etiqueta/etiqueta';

@Component({
  selector: 'app-root',
  imports: [Etiqueta],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App { }
