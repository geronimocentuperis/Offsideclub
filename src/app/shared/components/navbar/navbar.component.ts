import { Component, ElementRef, HostListener, OnDestroy, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { CarritoService } from '../../../core/services/carrito.service';
import { CatalogoService } from '../../../core/services/catalogo.service';
import { ArsCurrencyPipe } from '../../pipes/ars-currency.pipe';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [FormsModule, RouterLink, RouterLinkActive, ArsCurrencyPipe],
  template: `
    <header class="sticky top-0 z-40 border-b border-white/10 bg-brand-dark/95 backdrop-blur-md">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 sm:gap-x-6 sm:px-6 md:h-28 md:flex-nowrap md:py-0">
        <a routerLink="/" class="flex shrink-0 items-center">
          <img
            src="assets/logo-offside-club.webp"
            alt="Offside Club"
            width="400"
            height="185"
            class="h-12 w-auto object-contain sm:h-14 md:h-16"
          />
        </a>

        <form
          (ngSubmit)="buscarEnCatalogo()"
          class="relative z-50 order-3 w-full pb-1.5 md:order-none md:max-w-lg md:flex-1 md:pb-0"
        >
          <div class="flex items-center gap-1.5 rounded-full border border-white/15 bg-brand-surface/95 p-1 shadow-lg transition focus-within:border-brand-mint">
            <span class="pl-3 text-neutral-400" aria-hidden="true">
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input
              type="search"
              name="busquedaNavbar"
              aria-label="Buscar club, selección o año"
              [ngModel]="busqueda()"
              (ngModelChange)="alEscribir($event)"
              (focus)="busquedaAbierta.set(true)"
              placeholder="Buscá club, selección o año..."
              class="w-full min-w-0 bg-transparent px-1.5 py-1.5 text-xs text-white placeholder:text-neutral-400 focus:outline-none sm:text-sm"
            />
            <button
              type="submit"
              class="shrink-0 rounded-full bg-gradient-to-r from-brand-mint via-brand-teal to-brand-cyan px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-brand-dark transition hover:opacity-90"
            >
              Buscar
            </button>
          </div>

          @if (busquedaAbierta() && busquedaDebounced().trim().length >= 2) {
            <div class="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-2xl border border-white/15 bg-brand-surface shadow-2xl">
              @if (sugerencias().length > 0) {
                <div class="max-h-96 divide-y divide-white/10 overflow-y-auto">
                  @for (item of sugerencias(); track item.id) {
                    <a
                      [routerLink]="['/camiseta', item.slug]"
                      (click)="limpiarBusqueda()"
                      class="flex items-center gap-3 px-3.5 py-2.5 transition hover:bg-white/10"
                    >
                      <div class="h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-white p-1">
                        @if (item.imagenes.frente) {
                          <img
                            [src]="item.imagenes.frente"
                            [alt]="item.nombre"
                            loading="lazy"
                            decoding="async"
                            width="44"
                            height="44"
                            class="h-full w-full object-contain"
                          />
                        }
                      </div>
                      <div class="min-w-0 flex-1">
                        <p class="truncate text-xs font-bold text-white">{{ item.nombre }}</p>
                        <p class="truncate text-[10px] text-neutral-400">
                          {{ item.equipo }} · {{ item.modalidad === 'STOCK' ? 'Entrega en la semana' : 'Por encargue' }}
                        </p>
                      </div>
                      <span class="shrink-0 text-xs font-black text-brand-mint">
                        {{ item.precio | arsCurrency }}
                      </span>
                    </a>
                  }
                </div>
                <button
                  type="button"
                  (click)="buscarEnCatalogo()"
                  class="w-full border-t border-white/10 bg-brand-dark/80 px-4 py-2.5 text-center text-[11px] font-bold uppercase tracking-[0.15em] text-brand-cyan transition hover:bg-brand-dark hover:text-brand-mint"
                >
                  {{
                    totalCoincidencias() === 1
                      ? 'Ver el resultado en el catálogo →'
                      : 'Ver los ' + totalCoincidencias() + ' resultados en el catálogo →'
                  }}
                </button>
              } @else {
                <div class="px-4 py-3 text-xs text-neutral-300">
                  No encontramos prendas con "{{ busquedaDebounced().trim() }}".
                </div>
              }
            </div>
          }
        </form>

        <nav class="flex shrink-0 items-center gap-2.5 sm:gap-5">
          <a
            routerLink="/"
            routerLinkActive="text-brand-mint font-semibold"
            [routerLinkActiveOptions]="{ exact: true }"
            class="hidden text-xs uppercase tracking-[0.16em] text-neutral-300 transition hover:text-brand-mint md:inline"
          >
            Inicio
          </a>

          <div
            class="md:relative"
            (mouseenter)="menuAbierto.set(true)"
            (mouseleave)="menuAbierto.set(false)"
            (focusout)="onMenuFocusOut($event)"
          >
            <button
              type="button"
              aria-haspopup="true"
              [attr.aria-expanded]="menuAbierto()"
              (click)="toggleMenu($event)"
              class="inline-flex items-center gap-1 py-2 text-xs uppercase tracking-[0.16em] text-neutral-300 transition hover:text-brand-mint"
            >
              <span>Catálogo</span>
              <span class="text-[10px]">▾</span>
            </button>

            @if (menuAbierto()) {
              <div class="absolute inset-x-3 top-full z-[60] pt-1 md:inset-x-auto md:right-0 md:w-80">
                <div class="max-h-[calc(100vh-140px)] overflow-y-auto rounded-2xl border border-white/15 bg-brand-surface p-4 shadow-2xl">
                  <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-mint">
                    Tipo de prenda
                  </p>
                  <div class="mt-2 grid grid-cols-2 gap-1.5">
                    <a
                      routerLink="/catalogo"
                      (click)="menuAbierto.set(false)"
                      class="rounded-xl px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-white/10 hover:text-brand-mint"
                    >
                      Ver todo
                    </a>
                    <a
                      routerLink="/camisetas"
                      (click)="menuAbierto.set(false)"
                      class="rounded-xl px-2.5 py-1.5 text-xs text-neutral-300 hover:bg-white/10 hover:text-brand-mint"
                    >
                      Camisetas
                    </a>
                    <a
                      routerLink="/shorts"
                      (click)="menuAbierto.set(false)"
                      class="rounded-xl px-2.5 py-1.5 text-xs text-neutral-300 hover:bg-white/10 hover:text-brand-mint"
                    >
                      Shorts
                    </a>
                    <a
                      routerLink="/entrenamiento"
                      (click)="menuAbierto.set(false)"
                      class="rounded-xl px-2.5 py-1.5 text-xs text-neutral-300 hover:bg-white/10 hover:text-brand-mint"
                    >
                      Entrenamiento
                    </a>
                    <a
                      routerLink="/buzos"
                      (click)="menuAbierto.set(false)"
                      class="rounded-xl px-2.5 py-1.5 text-xs text-neutral-300 hover:bg-white/10 hover:text-brand-mint"
                    >
                      Buzos
                    </a>
                    <a
                      routerLink="/camperas"
                      (click)="menuAbierto.set(false)"
                      class="rounded-xl px-2.5 py-1.5 text-xs text-neutral-300 hover:bg-white/10 hover:text-brand-mint"
                    >
                      Camperas
                    </a>
                    <a
                      routerLink="/retro"
                      (click)="menuAbierto.set(false)"
                      class="rounded-xl px-2.5 py-1.5 text-xs text-neutral-300 hover:bg-white/10 hover:text-brand-mint"
                    >
                      Retro
                    </a>
                  </div>

                  <p class="mt-4 border-t border-white/10 pt-3 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-cyan">
                    Selecciones y Ligas
                  </p>
                  <div class="mt-2 grid grid-cols-2 gap-1.5">
                    <a
                      routerLink="/selecciones"
                      (click)="menuAbierto.set(false)"
                      class="rounded-xl px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-white/10 hover:text-brand-mint"
                    >
                      Selecciones
                    </a>
                    @for (liga of ligasMenu; track liga.slug) {
                      <a
                        [routerLink]="['/clubes', liga.slug]"
                        (click)="menuAbierto.set(false)"
                        class="rounded-xl px-2.5 py-1.5 text-xs text-neutral-300 hover:bg-white/10 hover:text-brand-mint"
                      >
                        {{ liga.label }}
                      </a>
                    }
                  </div>
                </div>
              </div>
            }
          </div>

          <a
            routerLink="/como-comprar"
            routerLinkActive="ring-2 ring-white/80"
            class="inline-flex items-center whitespace-nowrap rounded-full bg-amber-400 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-brand-dark shadow-md shadow-amber-400/20 transition hover:bg-amber-300 sm:px-3.5 sm:py-2 sm:text-xs sm:tracking-[0.14em]"
          >
            Cómo comprar
          </a>

          <button
            type="button"
            (click)="carrito.drawerAbierto.set(true)"
            class="relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-mint via-brand-teal to-brand-cyan px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand-dark transition hover:opacity-90"
          >
            <span>Pedido</span>
            <span
              class="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-brand-dark px-1.5 text-[11px] font-bold text-white"
            >
              {{ carrito.cantidadTotalItems() }}
            </span>
          </button>
        </nav>
      </div>
    </header>
  `,
})
export class NavbarComponent implements OnDestroy {
  protected readonly carrito = inject(CarritoService);
  private readonly catalogo = inject(CatalogoService);
  private readonly router = inject(Router);
  private readonly elementRef = inject(ElementRef);
  protected readonly menuAbierto = signal(false);
  protected readonly busqueda = signal('');
  protected readonly busquedaDebounced = signal('');
  protected readonly busquedaAbierta = signal(false);
  private debounceTimer: ReturnType<typeof setTimeout> | null = null;
  private ultimoPath = '';

  constructor() {
    this.router.events
      .pipe(
        filter((evento): evento is NavigationEnd => evento instanceof NavigationEnd),
        takeUntilDestroyed()
      )
      .subscribe((evento) => {
        const path = evento.urlAfterRedirects.split('?')[0];
        if (path !== this.ultimoPath) {
          this.ultimoPath = path;
          this.limpiarBusqueda();
          this.menuAbierto.set(false);
        }
      });
  }

  private readonly resultados = computed(() => {
    const q = this.busquedaDebounced().trim();
    if (q.length < 2) return [];
    return this.catalogo.filtrar({
      busqueda: q,
      categoria: 'TODAS',
      liga: 'TODAS',
      equipo: 'TODOS',
      modalidad: 'TODAS',
      talle: 'TODOS',
    });
  });

  protected readonly totalCoincidencias = computed(() => this.resultados().length);

  protected readonly sugerencias = computed(() => {
    const lista = this.resultados();
    const conFoto: typeof lista = [];
    const sinFoto: typeof lista = [];
    for (const p of lista) {
      if (p.imagenes.frente) {
        if (conFoto.length < 6) conFoto.push(p);
      } else if (sinFoto.length < 6) {
        sinFoto.push(p);
      }
      if (conFoto.length === 6) break;
    }
    return [...conFoto, ...sinFoto].slice(0, 6);
  });

  protected readonly ligasMenu = [
    { slug: 'liga-argentina', label: 'Liga Argentina' },
    { slug: 'brasileirao', label: 'Brasileirão' },
    { slug: 'premier-league', label: 'Premier League' },
    { slug: 'laliga', label: 'LaLiga' },
    { slug: 'serie-a', label: 'Serie A' },
    { slug: 'bundesliga', label: 'Bundesliga' },
    { slug: 'ligue-1', label: 'Ligue 1' },
    { slug: 'icons', label: 'Edición ICONS' },
    { slug: 'otras-ligas', label: 'Otras Ligas' },
  ];

  ngOnDestroy(): void {
    if (this.debounceTimer) clearTimeout(this.debounceTimer);
  }

  toggleMenu(event: Event): void {
    event.stopPropagation();
    this.menuAbierto.update((v) => !v);
    this.busquedaAbierta.set(false);
  }

  onMenuFocusOut(event: FocusEvent): void {
    const contenedor = event.currentTarget as HTMLElement | null;
    const siguiente = event.relatedTarget as Node | null;
    if (contenedor && siguiente && !contenedor.contains(siguiente)) {
      this.menuAbierto.set(false);
    }
  }

  alEscribir(valor: string): void {
    this.busqueda.set(valor);
    this.busquedaAbierta.set(true);
    this.menuAbierto.set(false);

    if (this.debounceTimer) clearTimeout(this.debounceTimer);
    if (valor.trim().length < 2) {
      this.busquedaDebounced.set(valor);
      return;
    }
    this.debounceTimer = setTimeout(() => {
      this.busquedaDebounced.set(valor);
    }, 150);
  }

  buscarEnCatalogo(): void {
    const q = this.busqueda().trim();
    this.limpiarBusqueda();
    this.router.navigate(['/catalogo'], {
      queryParams: q ? { q } : undefined,
    });
  }

  limpiarBusqueda(): void {
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }
    this.busqueda.set('');
    this.busquedaDebounced.set('');
    this.busquedaAbierta.set(false);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.menuAbierto.set(false);
      this.busquedaAbierta.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.menuAbierto.set(false);
    this.busquedaAbierta.set(false);
  }
}
