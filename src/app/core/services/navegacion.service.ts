import { Injectable, inject } from '@angular/core';
import { NavigationEnd, NavigationStart, Router } from '@angular/router';

export interface VistaCatalogo {
  limite: number;
  scrollY: number;
}

/**
 * Recuerda, por URL del catálogo, cuántas camisetas estaban cargadas y en qué
 * posición de scroll estaba el usuario, para restaurarlas al volver "atrás"
 * desde el detalle de un producto.
 */
@Injectable({ providedIn: 'root' })
export class NavegacionService {
  private readonly router = inject(Router);

  private readonly vistas = new Map<string, VistaCatalogo>();
  private urlActual = '';
  private duenio: object | null = null;
  private limiteActual: number | null = null;
  private restauracionPendiente: VistaCatalogo | null = null;
  private navegaciones = 0;

  constructor() {
    this.router.events.subscribe((evento) => {
      if (evento instanceof NavigationStart) {
        if (this.limiteActual !== null && this.urlActual) {
          this.vistas.set(this.urlActual, {
            limite: this.limiteActual,
            scrollY: window.scrollY,
          });
        }
        this.restauracionPendiente =
          evento.navigationTrigger === 'popstate' ? (this.vistas.get(evento.url) ?? null) : null;
      } else if (evento instanceof NavigationEnd) {
        this.urlActual = evento.urlAfterRedirects;
        this.navegaciones++;
      }
    });
  }

  tieneHistorialInterno(): boolean {
    return this.navegaciones > 1;
  }

  registrar(duenio: object, limite: number): void {
    this.duenio = duenio;
    this.limiteActual = limite;
  }

  liberar(duenio: object): void {
    if (this.duenio === duenio) {
      this.duenio = null;
      this.limiteActual = null;
    }
  }

  /** Devuelve (una sola vez) la vista a restaurar si se llegó con el botón "atrás". */
  consumirRestauracion(): VistaCatalogo | null {
    const vista = this.restauracionPendiente;
    this.restauracionPendiente = null;
    return vista;
  }
}
