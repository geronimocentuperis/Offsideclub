import { Component, OnDestroy, effect, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  CategoriaCamiseta,
  LigaClub,
  ModalidadVenta,
  Talle,
} from '../../../../core/models/producto.model';
import { FiltrosCatalogo } from '../../../../core/services/catalogo.service';

@Component({
  selector: 'app-filtros-barra',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="grid gap-3 rounded-2xl border border-neutral-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-6">
      <div>
        <label class="mb-1 block text-[10px] font-bold uppercase tracking-wider text-neutral-500">
          Tipo de prenda
        </label>
        <select
          [ngModel]="filtros().categoria"
          (ngModelChange)="cambiarCategoria($event)"
          class="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-xs font-semibold text-neutral-900 focus:border-brand-teal focus:outline-none"
        >
          @for (cat of categorias; track cat.valor) {
            <option [value]="cat.valor">{{ cat.etiqueta }}</option>
          }
        </select>
      </div>

      <div>
        <label class="mb-1 block text-[10px] font-bold uppercase tracking-wider text-neutral-500">
          Selecciones / Ligas
        </label>
        <select
          [ngModel]="filtros().liga"
          (ngModelChange)="cambiarLiga($event)"
          class="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-xs font-semibold text-neutral-900 focus:border-brand-teal focus:outline-none"
        >
          @for (liga of ligas; track liga.valor) {
            <option [value]="liga.valor">{{ liga.etiqueta }}</option>
          }
        </select>
      </div>

      <div>
        <label class="mb-1 block text-[10px] font-bold uppercase tracking-wider text-neutral-500">
          Club / Selección
        </label>
        <select
          [ngModel]="filtros().equipo"
          (ngModelChange)="cambiarEquipo($event)"
          class="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-xs font-semibold text-neutral-900 focus:border-brand-teal focus:outline-none"
        >
          <option value="TODOS">Todos ({{ equiposDisponibles().length }})</option>
          @for (eq of equiposDisponibles(); track eq) {
            <option [value]="eq">{{ eq }}</option>
          }
        </select>
      </div>

      <div>
        <label class="mb-1 block text-[10px] font-bold uppercase tracking-wider text-neutral-500">
          Modalidad
        </label>
        <select
          [ngModel]="filtros().modalidad"
          (ngModelChange)="cambiarModalidad($event)"
          class="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-xs font-medium text-neutral-800 focus:border-brand-teal focus:outline-none"
        >
          <option value="TODAS">Stock y Encargue</option>
          <option value="STOCK">Stock inmediato (Entrega en la semana)</option>
          <option value="ENCARGUE">Por encargue (10-15 días)</option>
        </select>
      </div>

      <div>
        <label class="mb-1 block text-[10px] font-bold uppercase tracking-wider text-neutral-500">
          Talle
        </label>
        <select
          [ngModel]="filtros().talle"
          (ngModelChange)="cambiarTalle($event)"
          class="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-xs font-medium text-neutral-800 focus:border-brand-teal focus:outline-none"
        >
          <option value="TODOS">Todos los talles</option>
          @for (t of talles; track t) {
            <option [value]="t">Talle {{ t }}</option>
          }
        </select>
      </div>

      <div>
        <label class="mb-1 block text-[10px] font-bold uppercase tracking-wider text-neutral-500">
          Buscar
        </label>
        <input
          type="search"
          [ngModel]="busquedaLocal()"
          (ngModelChange)="cambiarBusqueda($event)"
          placeholder="Club, selección o año..."
          class="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-brand-teal focus:outline-none"
        />
      </div>
    </div>
  `,
})
export class FiltrosBarraComponent implements OnDestroy {
  readonly filtros = input.required<FiltrosCatalogo>();
  readonly equiposDisponibles = input.required<string[]>();
  readonly filtrosChange = output<FiltrosCatalogo>();

  protected readonly busquedaLocal = signal('');
  private debounceTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    effect(() => {
      const remota = this.filtros().busqueda;
      if (remota !== this.busquedaLocal()) {
        this.busquedaLocal.set(remota);
      }
    });
  }

  ngOnDestroy(): void {
    if (this.debounceTimer) clearTimeout(this.debounceTimer);
  }

  protected readonly categorias: { valor: CategoriaCamiseta | 'TODAS'; etiqueta: string }[] = [
    { valor: 'TODAS', etiqueta: 'Todas las prendas' },
    { valor: 'CAMISETAS', etiqueta: 'Camisetas' },
    { valor: 'SHORTS', etiqueta: 'Shorts' },
    { valor: 'ENTRENAMIENTO', etiqueta: 'Ropa de entrenamiento' },
    { valor: 'BUZOS', etiqueta: 'Buzos de entrenamiento ($75.000)' },
    { valor: 'CAMPERAS', etiqueta: 'Camperas ($80.000)' },
    { valor: 'RETRO', etiqueta: 'Retro' },
  ];

  protected readonly ligas: { valor: LigaClub | 'TODAS'; etiqueta: string }[] = [
    { valor: 'TODAS', etiqueta: 'Todas (Selecciones y Ligas)' },
    { valor: 'SELECCIONES', etiqueta: 'Selecciones' },
    { valor: 'LIGA_ARGENTINA', etiqueta: 'Liga Argentina' },
    { valor: 'BRASILEIRAO', etiqueta: 'Brasileirão' },
    { valor: 'PREMIER_LEAGUE', etiqueta: 'Premier League' },
    { valor: 'LALIGA', etiqueta: 'LaLiga' },
    { valor: 'SERIE_A', etiqueta: 'Serie A' },
    { valor: 'BUNDESLIGA', etiqueta: 'Bundesliga' },
    { valor: 'LIGUE_1', etiqueta: 'Ligue 1' },
    { valor: 'ICONS', etiqueta: 'Edición ICONS' },
    { valor: 'OTRAS_LIGAS', etiqueta: 'Otras Ligas' },
  ];

  protected readonly talles: Talle[] = ['S', 'M', 'L', 'XL', 'XXL'];

  cambiarCategoria(categoria: CategoriaCamiseta | 'TODAS'): void {
    this.filtrosChange.emit({ ...this.filtros(), categoria });
  }

  cambiarLiga(liga: LigaClub | 'TODAS'): void {
    this.filtrosChange.emit({ ...this.filtros(), liga, equipo: 'TODOS' });
  }

  cambiarEquipo(equipo: string): void {
    this.filtrosChange.emit({ ...this.filtros(), equipo });
  }

  cambiarModalidad(modalidad: ModalidadVenta | 'TODAS'): void {
    this.filtrosChange.emit({ ...this.filtros(), modalidad });
  }

  cambiarTalle(talle: Talle | 'TODOS'): void {
    this.filtrosChange.emit({ ...this.filtros(), talle });
  }

  cambiarBusqueda(busqueda: string): void {
    this.busquedaLocal.set(busqueda);
    if (this.debounceTimer) clearTimeout(this.debounceTimer);
    this.debounceTimer = setTimeout(() => {
      this.filtrosChange.emit({ ...this.filtros(), busqueda });
    }, 180);
  }
}
