import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { finalize } from 'rxjs';
import { ButtonModule } from 'primeng/button';
import { Card } from 'primeng/card';
import { DialogModule } from 'primeng/dialog';
import { FormsModule } from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { EtiquetaApiService, EtiquetaResponse } from '../services/etiqueta-api.service';

@Component({
  selector: 'app-etiqueta',
  imports: [Card, ButtonModule, DialogModule, FormsModule, SelectModule],
  templateUrl: './etiqueta.html',
  styleUrl: './etiqueta.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Etiqueta {
  private readonly etiquetaApi = inject(EtiquetaApiService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly now = signal(new Date());
  private readonly refreshIntervalMs = 5 * 60 * 1000; // 5 minutos
  readonly isDialogVisible = signal(false);
  readonly isLoading = signal(false);
  readonly isErrorVisible = signal(false);
  readonly errorMessage = signal('');

  readonly plantCode = '22';
  readonly codigoOptions = [
    { label: 'LV432820', value: 'LV432820' },
    { label: 'LV432920', value: 'LV432920' }
  ];
  selectedCodigo = 'LV432820';
  previousCodigo = 'LV432820';

  constructor() {
    const timerId = window.setInterval(() => {
      this.now.set(new Date());
    }, this.refreshIntervalMs);

    this.destroyRef.onDestroy(() => {
      window.clearInterval(timerId);
    });
  }

  get yearTwoDigits(): string {
    return this.formatTwoDigits(this.now().getFullYear() % 100);
  }

  get weekTwoDigits(): string {
    return this.formatTwoDigits(this.getIsoWeek(this.now()));
  }

  get dayOfWeek(): string {
    return this.getIsoDayOfWeek(this.now()).toString();
  }

  get dateDisplay(): string {
    return `${this.formatTwoDigits(this.now().getDate())}/${this.formatTwoDigits(this.now().getMonth() + 1)}/${this.formatTwoDigits(this.now().getFullYear() % 100)}`;
  }

  get fullYearDisplay(): string {
    return this.now().getFullYear().toString();
  }

  get etiquetaCode(): string {
    return `${this.plantCode}${this.yearTwoDigits}${this.weekTwoDigits}${this.dayOfWeek}`;
  }
  //readonly etiquetaCode = `${this.plantCode}${this.yearTwoDigits}173`;

  private formatTwoDigits(value: number): string {
    return value.toString().padStart(2, '0');
  }

  private getIsoWeek(date: Date): number {
    const utcDate = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNumber = utcDate.getUTCDay() || 7;
    utcDate.setUTCDate(utcDate.getUTCDate() + 4 - dayNumber);
    const yearStart = new Date(Date.UTC(utcDate.getUTCFullYear(), 0, 1));

    return Math.ceil(((utcDate.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  }

  private getIsoDayOfWeek(date: Date): number {
    return date.getDay() === 0 ? 7 : date.getDay();
  }

  openModal(): void {
    if (!this.isLoading()) {
      this.isDialogVisible.set(true);
    }
  }

  changeCodigo(event: any): void {
    this.isDialogVisible.set(true);
  }

  aceptarCodigo(): void {
    this.previousCodigo = this.selectedCodigo;
    this.isDialogVisible.set(false);
  }

  cancelarCodigo(): void {

    this.selectedCodigo = this.previousCodigo;
    this.isDialogVisible.set(false);
  }

  // Este método se puede adaptar para enviar la etiqueta a la API de impresión, utilizando el formato requerido por la API.
  printEtiqueta(): void {

    this.isLoading.set(true);

    this.etiquetaApi
      .enviarEtiqueta({ valor: this.etiquetaCode, modelo: this.selectedCodigo })
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (resp: EtiquetaResponse) => {

          if (!resp.printed) {
            this.errorMessage.set(resp.mensaje ?? 'No fue posible imprimir la etiqueta.');
            this.isErrorVisible.set(true);
          }
          this.isDialogVisible.set(false);
        },
        error: (error: unknown) => {

          this.errorMessage.set('No fue posible enviar la etiqueta. Verifique la conexión e intente de nuevo.');
          this.isErrorVisible.set(true);
        },
      });
  }

}
