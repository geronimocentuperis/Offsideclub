import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogoService } from '../../core/services/catalogo.service';
import { ArsCurrencyPipe } from '../../shared/pipes/ars-currency.pipe';
import { ProductoCardComponent } from '../home/components/producto-card/producto-card.component';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [RouterLink, ArsCurrencyPipe, ProductoCardComponent],
  template: `
    <section class="relative border-b border-white/10 bg-brand-dark text-white">
      <div class="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          class="absolute -left-24 top-0 h-96 w-96 rounded-full bg-brand-mint/15 blur-3xl"
        ></div>
        <div
          class="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-brand-cyan/20 blur-3xl"
        ></div>
      </div>

      <div class="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div class="grid items-center gap-10 lg:grid-cols-12">
          <div class="lg:col-span-6">
            <div class="inline-flex items-center gap-2 rounded-full border border-brand-mint/30 bg-brand-mint/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-mint">
              <span class="h-2 w-2 rounded-full bg-brand-mint"></span>
              Lima · Zárate · Campana + Envíos a todo el país
            </div>

            <h1 class="mt-5 text-4xl font-black leading-[1.06] tracking-tight text-white sm:text-6xl">
              Vestí la camiseta con
              <span class="bg-gradient-to-r from-brand-mint via-brand-teal to-brand-cyan bg-clip-text text-transparent">
                estilo de cancha.
              </span>
            </h1>

            <p class="mt-5 max-w-xl text-base leading-relaxed text-neutral-300">
              Selecciones, clubes europeos y sudamericanos, ediciones retro, shorts, buzos y camperas.
              Stock inmediato y encargues a pedido con seña transparente del 70%.
            </p>

            <div class="mt-8 flex flex-wrap gap-3">
              <a
                href="#elegir-coleccion"
                class="rounded-full bg-gradient-to-r from-brand-mint via-brand-teal to-brand-cyan px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.18em] text-brand-dark shadow-lg shadow-brand-cyan/20 transition hover:scale-[1.02]"
              >
                Elegir categoría ↓
              </a>
              <a
                routerLink="/catalogo"
                class="rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white transition hover:border-brand-mint hover:text-brand-mint"
              >
                Ver todo el catálogo
              </a>
            </div>

            <div class="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <p class="text-xl font-black text-brand-mint sm:text-2xl">En la semana</p>
                <p class="text-[11px] uppercase tracking-wider text-neutral-400">Stock inmediato</p>
              </div>
              <div>
                <p class="text-2xl font-black text-brand-teal">10-15 días</p>
                <p class="text-[11px] uppercase tracking-wider text-neutral-400">Por encargue</p>
              </div>
              <div>
                <p class="text-2xl font-black text-brand-cyan">$0 envío</p>
                <p class="text-[11px] uppercase tracking-wider text-neutral-400">Lima · Zárate · Campana</p>
              </div>
            </div>
          </div>

          <div class="lg:col-span-6">
            <h2 class="mb-3.5 text-lg font-extrabold tracking-wide text-brand-mint sm:text-xl">
              Te puede interesar...
            </h2>
            <div class="grid grid-cols-2 gap-3.5">
              @if (catalogo.cargando() && destacadasHero().length === 0) {
                @for (n of [1, 2, 3, 4]; track n) {
                  <div class="overflow-hidden rounded-2xl border border-white/10 bg-white/10 p-3">
                    <div class="aspect-square animate-pulse rounded-xl bg-white/10"></div>
                    <div class="mt-2 h-4 w-2/3 animate-pulse rounded bg-white/10"></div>
                  </div>
                }
              } @else {
                @for (prod of destacadasHero(); track prod.id) {
                  <a
                    [routerLink]="['/camiseta', prod.slug]"
                    class="group relative overflow-hidden rounded-2xl border border-white/10 bg-white p-3 transition hover:-translate-y-1 hover:border-brand-mint"
                  >
                    <div class="aspect-square overflow-hidden">
                      <img
                        [src]="prod.imagenes.frente"
                        [alt]="prod.nombre"
                        fetchpriority="high"
                        decoding="async"
                        class="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div class="mt-2 flex items-center justify-between gap-2 border-t border-neutral-100 pt-2">
                      <span class="truncate text-xs font-bold text-neutral-900">{{ prod.equipo }}</span>
                      <span class="shrink-0 text-xs font-black text-brand-teal">{{ prod.precio | arsCurrency }}</span>
                    </div>
                  </a>
                }
              }
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="elegir-coleccion" class="border-b border-neutral-200 bg-white py-14">
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p class="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-teal">
              Categorías
            </p>
            <h2 class="mt-1.5 text-2xl font-black tracking-tight text-neutral-900 sm:text-3xl">
              Elegí qué querés ver
            </h2>
          </div>
          <a
            routerLink="/catalogo"
            class="text-xs font-bold uppercase tracking-[0.16em] text-neutral-900 underline underline-offset-4 hover:text-brand-teal"
          >
            Ver todo el catálogo →
          </a>
        </div>

        <div class="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          @for (cat of categoriasHome; track cat.ruta) {
            <a
              [routerLink]="cat.ruta"
              class="group flex flex-col justify-between rounded-2xl border border-neutral-200 bg-[#F8F8F6] p-6 transition hover:-translate-y-1 hover:border-brand-dark hover:bg-brand-dark hover:text-white hover:shadow-xl"
            >
              <div>
                <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-teal group-hover:text-brand-mint">
                  {{ cat.eyebrow }}
                </span>
                <h3 class="mt-2 text-xl font-black">{{ cat.titulo }}</h3>
                <p class="mt-2 text-xs leading-relaxed text-neutral-600 group-hover:text-neutral-300">
                  {{ cat.descripcion }}
                </p>
              </div>
              <span class="mt-6 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider group-hover:text-brand-mint">
                Entrar →
              </span>
            </a>
          }
        </div>

        <div class="mt-10 rounded-3xl bg-brand-dark p-6 text-white sm:p-8">
          <div class="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p class="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-mint">
                Selecciones y Ligas
              </p>
              <h3 class="mt-1 text-xl font-black sm:text-2xl">
                Entrá directo a tu selección o liga favorita
              </h3>
            </div>
            <a
              routerLink="/clubes"
              class="text-xs font-semibold uppercase tracking-wider text-brand-cyan hover:underline"
            >
              Ver todos los clubes →
            </a>
          </div>

          <div class="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            <a
              routerLink="/selecciones"
              class="flex items-center gap-3 rounded-2xl border border-brand-mint/40 bg-brand-mint/10 px-3.5 py-3 text-left text-brand-mint transition hover:bg-brand-mint hover:text-brand-dark"
            >
              <img
                src="assets/ligas/selecciones.webp"
                alt="Selecciones"
                loading="lazy"
                decoding="async"
                width="44"
                height="44"
                class="h-11 w-11 shrink-0 object-contain"
              />
              <div class="min-w-0">
                <span class="block truncate text-xs font-extrabold uppercase tracking-wider">
                  Selecciones
                </span>
                <span class="mt-0.5 block truncate text-[10px] opacity-80">
                  Mundial & Copas
                </span>
              </div>
            </a>
            @for (liga of ligasCards(); track liga.slug) {
              <a
                [routerLink]="['/clubes', liga.slug]"
                class="flex items-center gap-3 rounded-2xl border border-white/10 bg-brand-surface px-3.5 py-3 text-left transition hover:border-brand-mint hover:bg-brand-mint hover:text-brand-dark"
              >
                <img
                  [src]="liga.imagen"
                  [alt]="liga.titulo"
                  loading="lazy"
                  decoding="async"
                  width="44"
                  height="44"
                  class="h-11 w-11 shrink-0 object-contain"
                />
                <div class="min-w-0">
                  <span class="block truncate text-xs font-extrabold uppercase tracking-wider">
                    {{ liga.titulo }}
                  </span>
                  <span class="mt-0.5 block truncate text-[10px] opacity-75">
                    {{ liga.subtitulo }}
                  </span>
                </div>
              </a>
            }
          </div>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p class="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-teal">
            Stock inmediato · Entrega en la semana
          </p>
          <h2 class="mt-1.5 text-2xl font-black tracking-tight text-neutral-900 sm:text-3xl">
            Camisetas destacadas
          </h2>
        </div>
        <a
          routerLink="/camisetas"
          class="text-xs font-bold uppercase tracking-[0.16em] text-neutral-900 underline underline-offset-4 hover:text-brand-teal"
        >
          Ver todas las camisetas →
        </a>
      </div>

      <div class="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        @if (catalogo.cargando() && destacadasGrilla().length === 0) {
          @for (n of [1, 2, 3, 4]; track n) {
            <div class="overflow-hidden rounded-2xl bg-white p-4">
              <div class="aspect-square animate-pulse rounded-xl bg-neutral-200"></div>
              <div class="mt-3 h-4 w-3/4 animate-pulse rounded bg-neutral-200"></div>
              <div class="mt-2 h-4 w-1/2 animate-pulse rounded bg-neutral-100"></div>
            </div>
          }
        } @else {
          @for (producto of destacadasGrilla(); track producto.id) {
            <app-producto-card [producto]="producto" />
          }
        }
      </div>
    </section>

    <section class="border-t border-neutral-200 bg-white py-12">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-4 sm:px-6">
        <div class="max-w-xl">
          <p class="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-teal">
            ¿Primera vez en Offside Club?
          </p>
          <h2 class="mt-1.5 text-2xl font-black tracking-tight text-neutral-900">
            Conocé cómo comprar y calculá tu seña (70%)
          </h2>
          <p class="mt-2 text-sm text-neutral-600">
            Revisá la metodología paso a paso, el simulador de precios con envíos y las preguntas frecuentes.
          </p>
        </div>
        <a
          routerLink="/como-comprar"
          class="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-brand-dark shadow-md shadow-amber-400/20 transition hover:bg-amber-300"
        >
          Cómo comprar →
        </a>
      </div>
    </section>
  `,
})
export class InicioComponent {
  protected readonly catalogo = inject(CatalogoService);

  private readonly slugsDestacados = [
    'river-plate-icons-2026',
    'camiseta-retro-manga-larga-boca-2003',
    'argentina-match-titular-25-26',
    'short-argentina-match-azul-25-26',
    'real-madrid-icons-azul-2026',
    'barcelona-match-titular-26-27',
    'arsenal-match-titular-26-27',
    'liverpool-icons-verde-2026',
  ];

  protected readonly destacadasHero = computed(() => {
    const elegidas = this.slugsDestacados
      .slice(0, 4)
      .map((s) => this.catalogo.obtenerPorSlug(s))
      .filter((p): p is NonNullable<typeof p> => Boolean(p && p.imagenes.frente));
    if (this.catalogo.cargando()) return [];
    return elegidas.length === 4
      ? elegidas
      : this.catalogo.productos().filter((p) => p.imagenes.frente).slice(0, 4);
  });

  protected readonly destacadasGrilla = computed(() => {
    const elegidas = this.slugsDestacados
      .slice(4, 8)
      .map((s) => this.catalogo.obtenerPorSlug(s))
      .filter((p): p is NonNullable<typeof p> => Boolean(p && p.imagenes.frente));
    if (this.catalogo.cargando()) return [];
    return elegidas.length === 4
      ? elegidas
      : this.catalogo.productos().filter((p) => p.imagenes.frente).slice(4, 8);
  });

  protected readonly categoriasHome = [
    {
      ruta: '/camisetas',
      eyebrow: 'Temporada actual',
      titulo: 'Camisetas',
      descripcion: 'Selecciones y clubes en versión Aficionado, Jugador y Manga Larga.',
    },
    {
      ruta: '/shorts',
      eyebrow: 'Versión Jugador',
      titulo: 'Shorts',
      descripcion: 'Shorts oficiales de clubes y selecciones ($45.000).',
    },
    {
      ruta: '/entrenamiento',
      eyebrow: 'Campo',
      titulo: 'Entrenamiento',
      descripcion: 'Remeras y shorts de entrenamiento.',
    },
    {
      ruta: '/buzos',
      eyebrow: 'Abrigo técnico',
      titulo: 'Buzos de entrenamiento',
      descripcion: 'Buzos oficiales de entrenamiento ($75.000).',
    },
    {
      ruta: '/camperas',
      eyebrow: 'Rompevientos & Abrigo',
      titulo: 'Camperas',
      descripcion: 'Camperas deportivas y rompevientos ($80.000).',
    },
    {
      ruta: '/retro',
      eyebrow: 'Clásicos',
      titulo: 'Retro',
      descripcion: 'Ediciones históricas de los 90, 2000 y 2010 ($65.000).',
    },
  ];

  protected readonly ligasCards = computed(() => [
    { slug: 'liga-argentina', titulo: 'Liga Argentina', subtitulo: 'Argentina', imagen: 'assets/ligas/liga-argentina.webp' },
    { slug: 'brasileirao', titulo: 'Brasileirão', subtitulo: 'Brasil', imagen: 'assets/ligas/brasileirao.webp' },
    { slug: 'premier-league', titulo: 'Premier League', subtitulo: 'Inglaterra', imagen: 'assets/ligas/premier-league.webp' },
    { slug: 'laliga', titulo: 'LaLiga', subtitulo: 'España', imagen: 'assets/ligas/laliga.webp' },
    { slug: 'serie-a', titulo: 'Serie A', subtitulo: 'Italia', imagen: 'assets/ligas/serie-a.webp' },
    { slug: 'bundesliga', titulo: 'Bundesliga', subtitulo: 'Alemania', imagen: 'assets/ligas/bundesliga.webp' },
    { slug: 'ligue-1', titulo: 'Ligue 1', subtitulo: 'Francia', imagen: 'assets/ligas/ligue-1.webp' },
    { slug: 'icons', titulo: 'Edición ICONS', subtitulo: 'Especiales', imagen: 'assets/ligas/icons.webp' },
    { slug: 'otras-ligas', titulo: 'Otras Ligas', subtitulo: 'Europa', imagen: 'assets/ligas/otras-ligas.webp' },
  ]);
}
