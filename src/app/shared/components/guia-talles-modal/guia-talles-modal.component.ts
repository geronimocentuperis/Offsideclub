import { Component, HostListener, OnDestroy, OnInit, computed, effect, input, output, signal } from '@angular/core';
import { VersionCamiseta } from '../../../core/models/producto.model';

type TabTalle = 'HINCHA' | 'JUGADOR' | 'RETRO' | 'SHORT';

interface TablaTalle {
  titulo: string;
  calce: string;
  nota: string;
  columnas: [string, string, string];
  filas: [string, string, string][];
}

const TABLAS_POR_VERSION: Record<TabTalle, TablaTalle> = {
  HINCHA: {
    titulo: 'Aficionado (Hincha)',
    calce: 'Calce clásico / regular',
    nota: 'Corte tradicional cómodo para uso diario o cancha. Medí de axila a axila y desde el hombro hasta el ruedo.',
    columnas: ['Talle', 'Ancho (cm)', 'Largo (cm)'],
    filas: [
      ['S', '50', '70'],
      ['M', '52', '72'],
      ['L', '55', '74'],
      ['XL', '58', '76'],
      ['XXL', '61', '78'],
    ],
  },
  JUGADOR: {
    titulo: 'Jugador / Manga Larga',
    calce: 'Calce ajustado (Slim Fit)',
    nota: 'Tela más elástica y entallada al cuerpo (~2 cm menos de ancho que la versión Hincha). Si preferís que quede suelta o estás entre dos talles, elegí uno más.',
    columnas: ['Talle', 'Ancho (cm)', 'Largo (cm)'],
    filas: [
      ['S', '48', '69'],
      ['M', '50', '71'],
      ['L', '53', '73'],
      ['XL', '56', '75'],
      ['XXL', '59', '77'],
    ],
  },
  RETRO: {
    titulo: 'Retro',
    calce: 'Calce clásico de época (holgado)',
    nota: 'Moldería vintage levemente más amplia en pecho y hombros, con tela de mayor gramaje.',
    columnas: ['Talle', 'Ancho (cm)', 'Largo (cm)'],
    filas: [
      ['S', '51', '71'],
      ['M', '54', '73'],
      ['L', '57', '75'],
      ['XL', '60', '77'],
      ['XXL', '63', '79'],
    ],
  },
  SHORT: {
    titulo: 'Short Jugador',
    calce: 'Cintura elástica + largo estándar',
    nota: 'El ancho corresponde a la cintura en reposo medida de frente (estira unos 8-10 cm adicionales).',
    columnas: ['Talle', 'Cintura (cm)', 'Largo (cm)'],
    filas: [
      ['S', '36', '44'],
      ['M', '38', '46'],
      ['L', '40', '48'],
      ['XL', '42', '50'],
      ['XXL', '44', '52'],
    ],
  },
};

@Component({
  selector: 'app-guia-talles-modal',
  standalone: true,
  template: `
    <div
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
      (click)="cerrar.emit()"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="guia-talles-titulo"
        class="w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl"
        (click)="$event.stopPropagation()"
      >
        <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
          <div>
            <p class="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-teal">
              Medidas aproximadas por versión
            </p>
            <h3 id="guia-talles-titulo" class="text-lg font-black text-neutral-900">Guía de talles (cm)</h3>
          </div>
          <button
            type="button"
            aria-label="Cerrar guía de talles"
            (click)="cerrar.emit()"
            class="flex h-9 w-9 items-center justify-center rounded-full text-sm text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
          >
            ✕
          </button>
        </div>

        <div class="mt-4 flex flex-wrap gap-2">
          @for (tab of tabs; track tab.id) {
            <button
              type="button"
              (click)="tabActiva.set(tab.id)"
              [class]="
                tabActiva() === tab.id
                  ? 'rounded-full bg-brand-dark px-3.5 py-1.5 text-xs font-semibold text-brand-mint'
                  : 'rounded-full bg-neutral-100 px-3.5 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-200'
              "
            >
              {{ tab.label }}
            </button>
          }
        </div>

        <div class="mt-4 rounded-xl bg-[#F8F8F6] p-3.5">
          <p class="text-xs font-bold text-neutral-900">{{ tablaActual().calce }}</p>
          <p class="mt-1 text-xs leading-relaxed text-neutral-600">{{ tablaActual().nota }}</p>
        </div>

        <div class="mt-4 overflow-x-auto">
          <table class="w-full text-left text-sm">
            <thead>
              <tr class="border-b border-neutral-200 text-[11px] uppercase tracking-wider text-neutral-500">
                <th class="py-2">{{ tablaActual().columnas[0] }}</th>
                <th class="py-2">{{ tablaActual().columnas[1] }}</th>
                <th class="py-2">{{ tablaActual().columnas[2] }}</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-neutral-100 text-neutral-800">
              @for (fila of tablaActual().filas; track fila[0]) {
                <tr>
                  <td class="py-2 font-bold">{{ fila[0] }}</td>
                  <td>{{ fila[1] }}</td>
                  <td>{{ fila[2] }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
})
export class GuiaTallesModalComponent implements OnInit, OnDestroy {
  readonly versionInicial = input<VersionCamiseta>('HINCHA');
  readonly cerrar = output<void>();

  ngOnInit(): void {
    document.body.style.overflow = 'hidden';
  }

  ngOnDestroy(): void {
    document.body.style.overflow = '';
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.cerrar.emit();
  }

  protected readonly tabs: { id: TabTalle; label: string }[] = [
    { id: 'HINCHA', label: 'Aficionado' },
    { id: 'JUGADOR', label: 'Jugador / Manga Larga' },
    { id: 'RETRO', label: 'Retro' },
    { id: 'SHORT', label: 'Short' },
  ];

  protected readonly tabActiva = signal<TabTalle>('HINCHA');
  protected readonly tablaActual = computed(() => TABLAS_POR_VERSION[this.tabActiva()]);

  constructor() {
    effect(() => {
      const v = this.versionInicial();
      if (v === 'MANGA_LARGA') {
        this.tabActiva.set('JUGADOR');
      } else if (v === 'BUZO' || v === 'CAMPERA') {
        this.tabActiva.set('HINCHA');
      } else {
        this.tabActiva.set(v);
      }
    });
  }
}
