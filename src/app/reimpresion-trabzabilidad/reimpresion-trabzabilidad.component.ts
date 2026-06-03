import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal, OnInit } from '@angular/core';
import { finalize } from 'rxjs';
import { ButtonModule } from 'primeng/button';
import { Card } from 'primeng/card';
import { DialogModule } from 'primeng/dialog';
import { FormsModule } from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { EtiquetaApiService, EtiquetaResponse } from '../services/etiqueta-api.service';

@Component({
  selector: 'app-reimpresion-trabzabilidad',
  imports: [Card, ButtonModule, DialogModule, FormsModule, SelectModule],
  templateUrl: './reimpresion-trabzabilidad.component.html',
  styleUrls: ['./reimpresion-trabzabilidad.component.css']
})
export class ReimpresionTrabzabilidadComponent implements OnInit {
  private readonly etiquetaApi = inject(EtiquetaApiService);
  private readonly now = signal(new Date());
  readonly isLoading = signal(false);
  readonly isDialogVisible = signal(false);
  readonly isErrorVisible = signal(false);
  readonly errorMessage = signal('');
  dataMatrixInput = '';
  codeInput = 'A008T368';

  constructor() { }

  ngOnInit() {
  }

  get dateDisplay(): string {
    return `${this.formatTwoDigits(this.now().getDate())}/${this.formatTwoDigits(this.now().getMonth() + 1)}/${this.formatTwoDigits(this.now().getFullYear() % 100)}/${this.formatTwoDigits(this.now().getHours())}:${this.formatTwoDigits(this.now().getMinutes())}`;
  }

  get fullYearDisplay(): string {
    return this.now().getFullYear().toString();
  }

  get etiquetaCode(): string {
    return this.codeInput;
  }

  private formatTwoDigits(value: number): string {
    return value.toString().padStart(2, '0');
  }

  openModal(): void {
    if (!this.isLoading()) {
      this.isDialogVisible.set(true);
    }
  }

  printEtiqueta(): void {

    this.isLoading.set(true);

    this.etiquetaApi
      .reimprimirEtiquetaTrazabilidad({ dataMatrix: this.dataMatrixInput, code: this.codeInput })
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({

        next: (resp: EtiquetaResponse) => {
          this.dataMatrixInput = '';
          if (!resp.printed) {
            this.errorMessage.set(resp.mensaje ?? 'No fue posible imprimir la etiqueta.');
            this.isErrorVisible.set(true);
          }
          this.isDialogVisible.set(false);
        },
        error: (error: unknown) => {
          this.dataMatrixInput = '';
          this.errorMessage.set('No fue posible enviar la etiqueta. Verifique la conexión e intente de nuevo.');
          this.isErrorVisible.set(true);
        },
      });
  }

}
