import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { Card } from 'primeng/card';
import { DialogModule } from 'primeng/dialog';

@Component({
  selector: 'app-etiqueta',
  imports: [Card, ButtonModule, DialogModule],
  templateUrl: './etiqueta.html',
  styleUrl: './etiqueta.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Etiqueta {
  private readonly http = inject(HttpClient);
  private readonly today = new Date();
  readonly isDialogVisible = signal(false);

  readonly plantCode = '74';
  readonly yearTwoDigits = this.formatTwoDigits(this.today.getFullYear() % 100);
  readonly weekTwoDigits = this.formatTwoDigits(this.getIsoWeek(this.today));
  readonly dayOfWeek = this.getIsoDayOfWeek(this.today).toString();

  readonly dateDisplay = `${this.formatTwoDigits(this.today.getDate())}/${this.formatTwoDigits(this.today.getMonth() + 1)}/${this.formatTwoDigits(this.today.getFullYear() % 100)}`;
  readonly fullYearDisplay = this.today.getFullYear().toString();
  readonly etiquetaCode = `${this.plantCode}${this.yearTwoDigits}${this.weekTwoDigits}${this.dayOfWeek}`;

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
    this.isDialogVisible.set(true);
  }

  printEtiqueta(): void {
    this.http
      .post('http://localhost:3000/etiqueta', { valor: this.etiquetaCode })
      .subscribe({
        next: () => this.isDialogVisible.set(false),
        error: (error: unknown) => {
          console.error('Error al enviar etiquetaCode', error);
        },
      });
  }

}
