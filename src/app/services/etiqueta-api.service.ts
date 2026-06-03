import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface EtiquetaRequest {
    valor: string;
    modelo: string;
}

export interface EtiquetaResponse {
    printed?: boolean;
    mensaje?: string;
}

@Injectable({
    providedIn: 'root',
})
export class EtiquetaApiService {
    private readonly http = inject(HttpClient);
    private readonly pt = 'http://localhost:3000/etiqueta/pt';
    private readonly trazabilidad = 'http://localhost:3000/etiqueta/trazabilidad';
    private readonly reimpresionTrazabilidad = 'http://localhost:3000/reimpresion/trazabilidad';

    //imprimer etiqueta de producto terminado
    enviarEtiqueta(payload: EtiquetaRequest): Observable<EtiquetaResponse> {
        return this.http.post<EtiquetaResponse>(this.pt, payload);
    }

    //imprimir etiqueta de trazabilidad
    enviarEtiquetaTrazabilidad(payload: EtiquetaRequest): Observable<EtiquetaResponse> {
        return this.http.post<EtiquetaResponse>(this.trazabilidad, payload);
    }

    //reimprimir etiqueta de trazabilidad
    reimprimirEtiquetaTrazabilidad(payload: any): Observable<EtiquetaResponse> {
        return this.http.post<EtiquetaResponse>(this.reimpresionTrazabilidad, payload);
    }
}