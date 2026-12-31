import { Component, OnDestroy, computed, effect, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { combineLatest } from 'rxjs';
import {
  CategoriaCamiseta,
  LigaClub,
  ModalidadVenta,
  Talle,
} from '../../core/models/producto.model';
import { CatalogoService, FiltrosCatalogo } from '../../core/services/catalogo.service';
import { NavegacionService } from '../../core/services/navegacion.service';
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

const LIGA_NOMBRES: Record<LigaClub, string> = {
  SELECCIONES: 'Selecciones',
  LIGA_ARGENTINA: 'Liga Argentina',
  BRASILEIRAO: 'Brasileirão',
  PREMIER_LEAGUE: 'Premier League',
  LALIGA: 'LaLiga',
  SERIE_A: 'Serie A',
  BUNDESLIGA: 'Bundesliga',
  LIGUE_1: 'Ligue 1',
  ICONS: 'Edición ICONS',
  OTRAS_LIGAS: 'Otras Ligas',
};

const CATEGORIA_TITULOS: Record<CategoriaCamiseta, { titulo: string; subtitulo: string }> = {
  CAMISETAS: {
    titulo: 'Camisetas',
    subtitulo: 'Selecciones y clubes actuales (Aficionado, Jugador y Manga Larga)',
  },
  SHORTS: {
    titulo: 'Shorts Versión Jugador',
    subtitulo: 'Shorts oficiales de selecciones y clubes ($45.000)',
  },
  ENTRENAMIENTO: {
    titulo: 'Ropa de entrenamiento',
    subtitulo: 'Remeras y shorts de entrenamiento',
  },
  BUZOS: {
    titulo: 'Buzos de entrenamiento',
    subtitulo: 'Buzos oficiales de clubes y selecciones ($75.000)',
  },
  CAMPERAS: {
    titulo: 'Camperas',
    subtitulo: 'Camperas deportivas y rompevientos ($80.000)',
  },
  RETRO: {
    titulo: 'Camisetas Retro',
    subtitulo: 'Ediciones históricas de colección ($65.000)',
  },
};

const CATEGORIAS_VALIDAS = new Set<CategoriaCamiseta>([
  'CAMISETAS',
  'SHORTS',
  'ENTRENAMIENTO',
  'BUZOS',
  'CAMPERAS',
  'RETRO',
]);

const LIGAS_VALIDAS = new Set<LigaClub>([
  'SELECCIONES',
  'LIGA_ARGENTINA',
  'BRASILEIRAO',
  'PREMIER_LEAGUE',
  'LALIGA',
  'SERIE_A',
  'BUNDESLIGA',
  'LIGUE_1',
  'ICONS',
  'OTRAS_LIGAS',
]);

const TALLES_VALIDOS = new Set<Talle>(['S', 'M', 'L', 'XL', 'XXL']);

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, FiltrosBarraComponent, ProductoCardComponent],
  template: `
    <section class="border-b border-white/10 bg-brand-dark py-8 text-white">
      <div class="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-4 sm:px-6">
        <div>
          <nav aria-label="Migas de pan" class="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
            <a routerLink="/" class="text-brand-mint hover:underline">Inicio</a>
            <span aria-hidden="true">/</span>
            <span class="text-neutral-200">{{ tituloPagina() }}</span>
          </nav>
          <h1 class="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            {{ tituloPagina() }}
          </h1>
          <p class="mt-1 text-sm text-neutral-300">{{ subtituloPagina() }}</p>
        </div>
        <p class="text-xs text-neutral-400">
          Mostrando {{ productosVisibles().length }} de {{ productosFiltrados().length }}
          {{ productosFiltrados().length === 1 ? 'resultado' : 'resultados' }}
        </p>
      </div>
    </section>

    <section id="catalogo" class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      @if (ligaInvalida()) {
        <div class="mb-4 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-3 text-xs text-amber-900">
          No encontramos esa liga; te mostramos el catálogo completo para que elijas la que buscás.
        </div>
      }

      <app-filtros-barra
        [filtros]="filtros()"
        [equiposDisponibles]="equiposDisponibles()"
        (filtrosChange)="actualizarFiltros($event)"
      />

      @if (catalogo.errorCarga()) {
        <div class="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-3.5 text-xs text-amber-900">
          <span><strong>Aviso:</strong> No pudimos cargar el catálogo completo de stock inmediato.</span>
          <button
            type="button"
            (click)="catalogo.reintentarCarga()"
            class="rounded-full bg-brand-dark px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-mint"
          >
            Reintentar
          </button>
        </div>
      }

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
      } @else if (catalogo.cargando()) {
        <div class="mt-10 rounded-2xl border border-neutral-200 bg-white p-12 text-center">
          <p class="text-sm font-semibold text-neutral-600">Cargando catálogo...</p>
        </div>
      } @else if (catalogo.errorCarga()) {
        <div class="mt-10 rounded-2xl border border-amber-200 bg-amber-50 p-12 text-center">
          <p class="text-sm font-bold text-amber-900">
            No pudimos cargar el catálogo completo.
          </p>
          <p class="mt-1 text-xs text-amber-800">Revisá tu conexión e intentá nuevamente.</p>
          <button
            type="button"
            (click)="catalogo.reintentarCarga()"
            class="mt-4 rounded-full bg-brand-dark px-5 py-2 text-xs font-semibold uppercase tracking-wider text-brand-mint"
          >
            Reintentar
          </button>
        </div>
      } @else {
        <div class="mt-10 rounded-2xl border border-dashed border-neutral-300 bg-white p-12 text-center">
          <p class="text-sm font-semibold text-neutral-800">
            No encontramos prendas con esos filtros.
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
export class HomeComponent implements OnDestroy {
  protected readonly catalogo = inject(CatalogoService);
  private readonly navegacion = inject(NavegacionService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly ligaInvalida = signal(false);

  protected readonly filtros = signal<FiltrosCatalogo>({
    busqueda: '',
    categoria: 'TODAS',
    liga: 'TODAS',
    equipo: 'TODOS',
    modalidad: 'TODAS',
    talle: 'TODOS',
  });

  protected readonly limiteVisible = signal<number>(TAMANO_PAGINA);

  protected readonly equiposDisponibles = computed(() =>
    this.catalogo.obtenerEquiposPorLiga(this.filtros().liga)
  );

  protected readonly tituloPagina = computed(() => {
    const f = this.filtros();
    if (f.equipo !== 'TODOS') return f.equipo;
    if (f.liga !== 'TODAS') return LIGA_NOMBRES[f.liga];
    if (f.categoria !== 'TODAS') return CATEGORIA_TITULOS[f.categoria].titulo;
    if (f.busqueda.trim()) return `Resultados para "${f.busqueda.trim()}"`;
    return 'Catálogo completo';
  });

  protected readonly subtituloPagina = computed(() => {
    const f = this.filtros();
    if (f.liga === 'ICONS') return 'Prendas edición especial ICONS ($55.000)';
    if (f.liga !== 'TODAS') {
      return `Todas las prendas disponibles de ${LIGA_NOMBRES[f.liga]}`;
    }
    if (f.categoria !== 'TODAS') return CATEGORIA_TITULOS[f.categoria].subtitulo;
    return 'Todas las prendas disponibles en stock inmediato y por encargue';
  });

  constructor() {
    let restauracion = this.navegacion.consumirRestauracion();

    effect(() => this.navegacion.registrar(this, this.limiteVisible()));

    // Si cambia el catálogo (ej. carga lazy) y había un equipo incompatible, limpiarlo.
    effect(() => {
      const f = this.filtros();
      if (this.catalogo.cargando() || f.equipo === 'TODOS') return;
      const disponibles = this.equiposDisponibles();
      if (disponibles.length > 0 && !disponibles.includes(f.equipo)) {
        this.actualizarFiltros({ ...f, equipo: 'TODOS' });
      }
    });

    combineLatest([this.route.data, this.route.params, this.route.queryParams])
      .pipe(takeUntilDestroyed())
      .subscribe(([data, params, query]) => {
        const ligaSlug = params['liga'] as string | undefined;
        const ligaInfo = ligaSlug ? SLUG_A_LIGA[ligaSlug] : undefined;
        this.ligaInvalida.set(Boolean(ligaSlug && !ligaInfo));

        const catData = data['categoria'] as CategoriaCamiseta | undefined;
        const catQuery = query['categoria'] as CategoriaCamiseta | undefined;
        const categoria: CategoriaCamiseta | 'TODAS' =
          catQuery && CATEGORIAS_VALIDAS.has(catQuery)
            ? catQuery
            : catData && CATEGORIAS_VALIDAS.has(catData)
              ? catData
              : 'TODAS';

        const ligaData = data['liga'] as LigaClub | undefined;
        const ligaQuery = query['liga'] as LigaClub | undefined;
        const liga: LigaClub | 'TODAS' =
          ligaQuery && LIGAS_VALIDAS.has(ligaQuery)
            ? ligaQuery
            : ligaInfo
              ? ligaInfo.liga
              : ligaData
                ? ligaData
                : 'TODAS';

        const modQuery = query['modalidad'] as ModalidadVenta | undefined;
        const modalidad: ModalidadVenta | 'TODAS' =
          modQuery === 'STOCK' || modQuery === 'ENCARGUE' ? modQuery : 'TODAS';

        const talleQuery = query['talle'] as Talle | undefined;
        const talle: Talle | 'TODOS' =
          talleQuery && TALLES_VALIDOS.has(talleQuery) ? talleQuery : 'TODOS';

        const equipoQuery = (query['equipo'] as string | undefined) || 'TODOS';
        const busquedaQuery = (query['q'] as string | undefined) || '';

        this.filtros.set({
          busqueda: busquedaQuery,
          categoria,
          liga,
          equipo: equipoQuery,
          modalidad,
          talle,
        });
        this.limiteVisible.set(restauracion?.limite ?? TAMANO_PAGINA);
        if (restauracion) {
          this.restaurarScroll(restauracion.scrollY);
          restauracion = null;
        }
      });
  }

  ngOnDestroy(): void {
    this.navegacion.liberar(this);
  }

  private restaurarScroll(y: number): void {
    let intentos = 0;
    const intentar = () => {
      window.scrollTo(0, y);
      intentos++;
      if (Math.abs(window.scrollY - y) > 4 && intentos < 40) {
        requestAnimationFrame(intentar);
      }
    };
    requestAnimationFrame(intentar);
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
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        categoria: nuevos.categoria !== 'TODAS' ? nuevos.categoria : null,
        liga: nuevos.liga !== 'TODAS' ? nuevos.liga : null,
        equipo: nuevos.equipo !== 'TODOS' ? nuevos.equipo : null,
        modalidad: nuevos.modalidad !== 'TODAS' ? nuevos.modalidad : null,
        talle: nuevos.talle !== 'TODOS' ? nuevos.talle : null,
        q: nuevos.busqueda.trim() ? nuevos.busqueda.trim() : null,
      },
      replaceUrl: true,
    });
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
