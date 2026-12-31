import { Component, OnDestroy, computed, effect, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  CategoriaCamiseta,
  LigaClub,
  ModalidadVenta,
  Talle,
} from '../../../../core/models/producto.model';
import { FiltrosCatalogo } from '../../../../core/services/catalogo.service';

interface ChipFiltro {
  id: 'talle' | 'equipo' | 'categoria' | 'liga' | 'modalidad' | 'busqueda';
  etiqueta: string;
}

@Component({
  selector: 'app-filtros-barra',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="space-y-3">
      <!-- Barra compacta mobile -->
      <div class="flex items-center gap-2 md:hidden">
        <div class="relative flex-1">
          <label for="filtro-buscar-mobile" class="sr-only">Buscar en catálogo</label>
          <input
            id="filtro-buscar-mobile"
            type="search"
            [ngModel]="busquedaLocal()"
            (ngModelChange)="cambiarBusqueda($event)"
            placeholder="Club, selección o año..."
            class="w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-brand-teal focus:outline-none"
          />
        </div>
        <button
          type="button"
          (click)="panelMobileAbierto.set(true)"
          class="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-brand-dark bg-brand-dark px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-brand-mint"
        >
          <span>Filtros</span>
          @if (cantidadActivos() > 0) {
            <span class="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-brand-mint px-1 text-[10px] font-black text-brand-dark">
              {{ cantidadActivos() }}
            </span>
          }
        </button>
      </div>

      <!-- Barra completa desktop -->
      <div class="hidden gap-3 rounded-2xl border border-neutral-200 bg-white p-4 md:grid md:grid-cols-3 lg:grid-cols-6">
        <div>
          <label for="filtro-talle" class="mb-1 block text-[10px] font-bold uppercase tracking-wider text-neutral-500">
            Talle
          </label>
          <select
            id="filtro-talle"
            [ngModel]="filtros().talle"
            (ngModelChange)="cambiarTalle($event)"
            class="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-xs font-semibold text-neutral-900 focus:border-brand-teal focus:outline-none"
          >
            <option value="TODOS">Todos los talles</option>
            @for (t of talles; track t) {
              <option [value]="t">Talle {{ t }}</option>
            }
          </select>
        </div>

        <div>
          <label for="filtro-equipo" class="mb-1 block text-[10px] font-bold uppercase tracking-wider text-neutral-500">
            Club / Selección
          </label>
          <select
            id="filtro-equipo"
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
          <label for="filtro-categoria" class="mb-1 block text-[10px] font-bold uppercase tracking-wider text-neutral-500">
            Tipo de prenda
          </label>
          <select
            id="filtro-categoria"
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
          <label for="filtro-liga" class="mb-1 block text-[10px] font-bold uppercase tracking-wider text-neutral-500">
            Selecciones / Ligas
          </label>
          <select
            id="filtro-liga"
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
          <label for="filtro-modalidad" class="mb-1 block text-[10px] font-bold uppercase tracking-wider text-neutral-500">
            Modalidad
          </label>
          <select
            id="filtro-modalidad"
            [ngModel]="filtros().modalidad"
            (ngModelChange)="cambiarModalidad($event)"
            class="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-xs font-medium text-neutral-800 focus:border-brand-teal focus:outline-none"
          >
            <option value="TODAS">Stock y Encargue</option>
            <option value="STOCK">Entrega en la semana</option>
            <option value="ENCARGUE">Por encargue (10 a 15 días hábiles)</option>
          </select>
        </div>

        <div>
          <label for="filtro-buscar" class="mb-1 block text-[10px] font-bold uppercase tracking-wider text-neutral-500">
            Buscar
          </label>
          <input
            id="filtro-buscar"
            type="search"
            [ngModel]="busquedaLocal()"
            (ngModelChange)="cambiarBusqueda($event)"
            placeholder="Club, selección o año..."
            class="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-brand-teal focus:outline-none"
          />
        </div>
      </div>

      <!-- Chips de filtros activos -->
      @if (chipsActivos().length > 0) {
        <div class="flex flex-wrap items-center gap-2">
          @for (chip of chipsActivos(); track chip.id) {
            <button
              type="button"
              (click)="quitarFiltro(chip.id)"
              [attr.aria-label]="'Quitar filtro ' + chip.etiqueta"
              class="inline-flex items-center gap-1.5 rounded-full border border-brand-teal/40 bg-brand-dark px-3 py-1 text-[11px] font-semibold text-brand-mint transition hover:opacity-90"
            >
              <span>{{ chip.etiqueta }}</span>
              <span aria-hidden="true" class="text-xs opacity-80">×</span>
            </button>
          }
          <button
            type="button"
            (click)="limpiarTodo()"
            class="px-2 py-1 text-[11px] font-semibold text-neutral-600 underline underline-offset-2 hover:text-neutral-900"
          >
            Limpiar todo
          </button>
        </div>
      }
    </div>

    <!-- Bottom sheet de filtros en mobile -->
    @if (panelMobileAbierto()) {
      <div
        class="fixed inset-0 z-50 flex items-end bg-black/50 backdrop-blur-sm md:hidden"
        (click)="panelMobileAbierto.set(false)"
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="filtros-mobile-titulo"
          class="max-h-[85vh] w-full overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl"
          (click)="$event.stopPropagation()"
        >
          <div class="flex items-center justify-between border-b border-neutral-200 pb-3">
            <h2 id="filtros-mobile-titulo" class="text-base font-black text-neutral-900">
              Filtros
            </h2>
            <button
              type="button"
              aria-label="Cerrar filtros"
              (click)="panelMobileAbierto.set(false)"
              class="flex h-9 w-9 items-center justify-center rounded-full text-sm text-neutral-500 hover:bg-neutral-100"
            >
              ✕
            </button>
          </div>

          <div class="mt-4 space-y-4">
            <div>
              <label for="filtro-talle-m" class="mb-1.5 block text-xs font-bold text-neutral-700">
                Talle
              </label>
              <select
                id="filtro-talle-m"
                [ngModel]="filtros().talle"
                (ngModelChange)="cambiarTalle($event)"
                class="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2.5 text-sm font-medium text-neutral-900 focus:border-brand-teal focus:outline-none"
              >
                <option value="TODOS">Todos los talles</option>
                @for (t of talles; track t) {
                  <option [value]="t">Talle {{ t }}</option>
                }
              </select>
            </div>

            <div>
              <label for="filtro-equipo-m" class="mb-1.5 block text-xs font-bold text-neutral-700">
                Club / Selección
              </label>
              <select
                id="filtro-equipo-m"
                [ngModel]="filtros().equipo"
                (ngModelChange)="cambiarEquipo($event)"
                class="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2.5 text-sm font-medium text-neutral-900 focus:border-brand-teal focus:outline-none"
              >
                <option value="TODOS">Todos ({{ equiposDisponibles().length }})</option>
                @for (eq of equiposDisponibles(); track eq) {
                  <option [value]="eq">{{ eq }}</option>
                }
              </select>
            </div>

            <div>
              <label for="filtro-categoria-m" class="mb-1.5 block text-xs font-bold text-neutral-700">
                Tipo de prenda
              </label>
              <select
                id="filtro-categoria-m"
                [ngModel]="filtros().categoria"
                (ngModelChange)="cambiarCategoria($event)"
                class="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2.5 text-sm font-medium text-neutral-900 focus:border-brand-teal focus:outline-none"
              >
                @for (cat of categorias; track cat.valor) {
                  <option [value]="cat.valor">{{ cat.etiqueta }}</option>
                }
              </select>
            </div>

            <div>
              <label for="filtro-liga-m" class="mb-1.5 block text-xs font-bold text-neutral-700">
                Selecciones / Ligas
              </label>
              <select
                id="filtro-liga-m"
                [ngModel]="filtros().liga"
                (ngModelChange)="cambiarLiga($event)"
                class="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2.5 text-sm font-medium text-neutral-900 focus:border-brand-teal focus:outline-none"
              >
                @for (liga of ligas; track liga.valor) {
                  <option [value]="liga.valor">{{ liga.etiqueta }}</option>
                }
              </select>
            </div>

            <div>
              <label for="filtro-modalidad-m" class="mb-1.5 block text-xs font-bold text-neutral-700">
                Modalidad
              </label>
              <select
                id="filtro-modalidad-m"
                [ngModel]="filtros().modalidad"
                (ngModelChange)="cambiarModalidad($event)"
                class="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2.5 text-sm font-medium text-neutral-900 focus:border-brand-teal focus:outline-none"
              >
                <option value="TODAS">Stock y Encargue</option>
                <option value="STOCK">Entrega en la semana</option>
                <option value="ENCARGUE">Por encargue (10 a 15 días hábiles)</option>
              </select>
            </div>
          </div>

          <div class="mt-6 flex gap-2">
            <button
              type="button"
              (click)="limpiarTodo(); panelMobileAbierto.set(false)"
              class="flex-1 rounded-full border border-neutral-300 px-4 py-3 text-xs font-bold uppercase tracking-wider text-neutral-700"
            >
              Limpiar
            </button>
            <button
              type="button"
              (click)="panelMobileAbierto.set(false)"
              class="flex-1 rounded-full bg-gradient-to-r from-brand-mint via-brand-teal to-brand-cyan px-4 py-3 text-xs font-bold uppercase tracking-wider text-brand-dark"
            >
              Aplicar
            </button>
          </div>
        </div>
      </div>
    }
  `,
})
export class FiltrosBarraComponent implements OnDestroy {
  readonly filtros = input.required<FiltrosCatalogo>();
  readonly equiposDisponibles = input.required<string[]>();
  readonly filtrosChange = output<FiltrosCatalogo>();

  protected readonly busquedaLocal = signal('');
  protected readonly panelMobileAbierto = signal(false);
  private debounceTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    effect(() => {
      const remota = this.filtros().busqueda;
      if (remota !== this.busquedaLocal()) {
        if (this.debounceTimer) {
          clearTimeout(this.debounceTimer);
          this.debounceTimer = null;
        }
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
    { valor: 'BUZOS', etiqueta: 'Buzos de entrenamiento' },
    { valor: 'CAMPERAS', etiqueta: 'Camperas' },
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

  protected readonly chipsActivos = computed<ChipFiltro[]>(() => {
    const f = this.filtros();
    const chips: ChipFiltro[] = [];
    if (f.talle !== 'TODOS') chips.push({ id: 'talle', etiqueta: `Talle ${f.talle}` });
    if (f.equipo !== 'TODOS') chips.push({ id: 'equipo', etiqueta: f.equipo });
    if (f.categoria !== 'TODAS') {
      const cat = this.categorias.find((c) => c.valor === f.categoria)?.etiqueta ?? f.categoria;
      chips.push({ id: 'categoria', etiqueta: cat });
    }
    if (f.liga !== 'TODAS') {
      const lg = this.ligas.find((l) => l.valor === f.liga)?.etiqueta ?? f.liga;
      chips.push({ id: 'liga', etiqueta: lg });
    }
    if (f.modalidad !== 'TODAS') {
      chips.push({
        id: 'modalidad',
        etiqueta: f.modalidad === 'STOCK' ? 'Entrega en la semana' : 'Por encargue',
      });
    }
    if (f.busqueda.trim()) {
      chips.push({ id: 'busqueda', etiqueta: `"${f.busqueda.trim()}"` });
    }
    return chips;
  });

  protected readonly cantidadActivos = computed(() => this.chipsActivos().length);

  quitarFiltro(id: ChipFiltro['id']): void {
    const f = this.filtros();
    if (id === 'busqueda') {
      if (this.debounceTimer) {
        clearTimeout(this.debounceTimer);
        this.debounceTimer = null;
      }
      this.busquedaLocal.set('');
      this.filtrosChange.emit({ ...f, busqueda: '' });
    } else if (id === 'talle') {
      this.filtrosChange.emit({ ...f, talle: 'TODOS' });
    } else if (id === 'equipo') {
      this.filtrosChange.emit({ ...f, equipo: 'TODOS' });
    } else if (id === 'categoria') {
      this.filtrosChange.emit({ ...f, categoria: 'TODAS' });
    } else if (id === 'liga') {
      this.filtrosChange.emit({ ...f, liga: 'TODAS', equipo: 'TODOS' });
    } else if (id === 'modalidad') {
      this.filtrosChange.emit({ ...f, modalidad: 'TODAS' });
    }
  }

  limpiarTodo(): void {
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }
    this.busquedaLocal.set('');
    this.filtrosChange.emit({
      busqueda: '',
      categoria: 'TODAS',
      liga: 'TODAS',
      equipo: 'TODOS',
      modalidad: 'TODAS',
      talle: 'TODOS',
    });
  }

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
