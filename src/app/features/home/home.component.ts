import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { combineLatest } from 'rxjs';
import {
  CategoriaCamiseta,
  LigaClub,
  ModalidadVenta,
} from '../../core/models/producto.model';
import { CatalogoService, FiltrosCatalogo } from '../../core/services/catalogo.service';
import { FiltrosBarraComponent } from './components/filtros-barra/filtros-barra.component';
import { ProductoCardComponent } from './components/producto-card/producto-card.component';

const TAMANO_PAGINA = 24;

const SLUG_A_LIGA: Record<string, { liga: LigaClub; nombre: string }> = {
  'liga-argentina': { liga: 'LIGA_ARGENTINA', nombre: 'Liga Argentina' },
  brasileirao: { liga: 'BRASILEIRAO', nombre: 'Brasileirão' },
  'premier-league': { liga: 'PREMIER_LEAGUE', nombre: 'Premier League' },
  laliga: { liga: 'LALIGA', nombre: 'LaLiga' },
  'serie-a': { liga: 'SERIE_A', nombre: 'Serie A' },
  bundesliga: { liga: 'BUNDESLIGA', nombre: 'Bundesliga' },
  'ligue-1': { liga: 'LIGUE_1', nombre: 'Ligue 1' },
  icons: { liga: 'ICONS', nombre: 'Edición ICONS' },
  'otras-ligas': { liga: 'OTRAS_LIGAS', nombre: 'Otras Ligas' },
};

const CATEGORIAS_VALIDAS = new Set<CategoriaCamiseta>([
  'CAMISETAS',
  'SHORTS',
  'ENTRENAMIENTO',
  'RETRO',
]);

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, FiltrosBarraComponent, ProductoCardComponent],
  template: `
    <section class="border-b border-white/10 bg-brand-dark py-8 text-white">
      <div class="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-4 sm:px-6">
        <div>
          <a
            routerLink="/"
            class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-mint hover:underline"
          >
            ← Volver al inicio
          </a>
          <h1 class="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            {{ tituloPagina() }}
          </h1>
          <p class="mt-1 text-sm text-neutral-300">{{ subtituloPagina() }}</p>
        </div>
        <p class="text-xs text-neutral-400">
          Mostrando {{ productosVisibles().length }} de {{ productosFiltrados().length }} resultado(s)
        </p>
      </div>
    </section>

    <section id="catalogo" class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <app-filtros-barra
        [filtros]="filtros()"
        [equiposDisponibles]="equiposDisponibles()"
        (filtrosChange)="actualizarFiltros($event)"
      />

      @if (productosVisibles().length > 0) {
        <div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          @for (producto of productosVisibles(); track producto.id) {
            <app-producto-card [producto]="producto" />
          }
        </div>

        @if (hayMasResultados()) {
          <div class="mt-10 flex justify-center">
            <button
              type="button"
              (click)="cargarMas()"
              class="rounded-full border border-brand-dark bg-white px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-dark transition hover:bg-brand-dark hover:text-brand-mint"
            >
              Cargar más ({{ productosFiltrados().length - productosVisibles().length }} restantes)
            </button>
          </div>
        }
      } @else {
        <div class="mt-10 rounded-2xl border border-dashed border-neutral-300 bg-white p-12 text-center">
          <p class="text-sm font-semibold text-neutral-800">
            No encontramos productos con esos filtros.
          </p>
          <button
            type="button"
            (click)="limpiarFiltros()"
            class="mt-4 rounded-full bg-brand-dark px-5 py-2 text-xs font-semibold uppercase tracking-wider text-brand-mint"
          >
            Limpiar filtros
          </button>
        </div>
      }
    </section>
  `,
})
export class HomeComponent {
  private readonly catalogo = inject(CatalogoService);
  private readonly route = inject(ActivatedRoute);

  protected readonly tituloPagina = signal('Catálogo');
  protected readonly subtituloPagina = signal('Todas las prendas disponibles');

  protected readonly filtros = signal<FiltrosCatalogo>({
    busqueda: '',
    categoria: 'TODAS',
    liga: 'TODAS',
    equipo: 'TODOS',
    modalidad: 'TODAS',
    talle: 'TODOS',
  });

  protected readonly equiposDisponibles = computed(() =>
    this.catalogo.obtenerEquiposPorLiga(this.filtros().liga)
  );

  protected readonly limiteVisible = signal<number>(TAMANO_PAGINA);

  constructor() {
    combineLatest([this.route.data, this.route.params, this.route.queryParams])
      .pipe(takeUntilDestroyed())
      .subscribe(([data, params, query]) => {
        const ligaSlug = params['liga'] as string | undefined;
        const ligaInfo = ligaSlug ? SLUG_A_LIGA[ligaSlug] : undefined;

        const catData = data['categoria'] as CategoriaCamiseta | undefined;
        const catQuery = query['categoria'] as CategoriaCamiseta | undefined;
        const categoria: CategoriaCamiseta | 'TODAS' =
          catData && CATEGORIAS_VALIDAS.has(catData)
            ? catData
            : catQuery && CATEGORIAS_VALIDAS.has(catQuery)
              ? catQuery
              : 'TODAS';

        const ligaData = data['liga'] as LigaClub | undefined;
        const liga: LigaClub | 'TODAS' = ligaInfo
          ? ligaInfo.liga
          : ligaData
            ? ligaData
            : 'TODAS';

        const modQuery = query['modalidad'] as ModalidadVenta | undefined;
        const modalidad: ModalidadVenta | 'TODAS' =
          modQuery === 'STOCK' || modQuery === 'ENCARGUE' ? modQuery : 'TODAS';

        this.tituloPagina.set(
          ligaInfo ? `Clubes · ${ligaInfo.nombre}` : (data['titulo'] as string) ?? 'Catálogo'
        );
        this.subtituloPagina.set(
          ligaInfo
            ? `Camisetas, shorts y retro de ${ligaInfo.nombre}`
            : (data['subtitulo'] as string) ?? 'Todas las prendas disponibles'
        );

        this.filtros.set({
          busqueda: '',
          categoria,
          liga,
          equipo: 'TODOS',
          modalidad,
          talle: 'TODOS',
        });
        this.limiteVisible.set(TAMANO_PAGINA);
      });
  }

  protected readonly productosFiltrados = computed(() =>
    this.catalogo.filtrar(this.filtros())
  );

  protected readonly productosVisibles = computed(() =>
    this.productosFiltrados().slice(0, this.limiteVisible())
  );

  protected readonly hayMasResultados = computed(
    () => this.productosVisibles().length < this.productosFiltrados().length
  );

  actualizarFiltros(nuevos: FiltrosCatalogo): void {
    this.filtros.set(nuevos);
    this.limiteVisible.set(TAMANO_PAGINA);
  }

  cargarMas(): void {
    this.limiteVisible.update((actual) => actual + TAMANO_PAGINA);
  }

  limpiarFiltros(): void {
    this.actualizarFiltros({
      busqueda: '',
      categoria: 'TODAS',
      liga: 'TODAS',
      equipo: 'TODOS',
      modalidad: 'TODAS',
      talle: 'TODOS',
    });
  }
}
