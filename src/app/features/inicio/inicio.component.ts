import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArsCurrencyPipe } from '../../shared/pipes/ars-currency.pipe';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [RouterLink, ArsCurrencyPipe],
  template: `
    <section class="relative overflow-hidden border-b border-white/10 bg-brand-dark text-white">
      <div
        class="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-brand-mint/15 blur-3xl"
      ></div>
      <div
        class="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-brand-cyan/20 blur-3xl"
      ></div>

      <div class="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div class="grid items-center gap-10 lg:grid-cols-12">
          <div class="lg:col-span-7">
            <div class="inline-flex items-center gap-2 rounded-full border border-brand-mint/30 bg-brand-mint/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-mint">
              <span class="h-2 w-2 rounded-full bg-brand-mint"></span>
              Lima · Zárate · Campana + Envíos a todo el país
            </div>

            <h1 class="mt-5 text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl">
              Vestí la camiseta con
              <span class="bg-gradient-to-r from-brand-mint via-brand-teal to-brand-cyan bg-clip-text text-transparent">
                estilo de cancha.
              </span>
            </h1>

            <p class="mt-5 max-w-xl text-base leading-relaxed text-neutral-300">
              Selecciones, clubes europeos y sudamericanos, ediciones retro y shorts.
              Stock inmediato y encargues a pedido con seña del 70%.
            </p>

            <div class="mt-8 flex flex-wrap gap-3">
              <a
                href="#elegir-coleccion"
                class="rounded-full bg-gradient-to-r from-brand-mint via-brand-teal to-brand-cyan px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.18em] text-brand-dark shadow-lg shadow-brand-cyan/20 transition hover:scale-[1.02]"
              >
                Elegir categoría ↓
              </a>
              <a
                href="#metodologia"
                class="rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white transition hover:border-brand-mint hover:text-brand-mint"
              >
                Cómo funciona
              </a>
            </div>

            <div class="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <p class="text-2xl font-black text-brand-mint">3-4 días</p>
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

          <div class="lg:col-span-5">
            <div class="rounded-3xl bg-gradient-to-br from-brand-mint/40 via-brand-teal/20 to-brand-cyan/40 p-[1px] shadow-2xl">
              <div class="rounded-3xl bg-brand-surface p-6 sm:p-7">
                <div class="border-b border-white/10 pb-4">
                  <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-brand-cyan">
                    Valores oficiales
                  </p>
                  <h2 class="text-xl font-black text-white">Lista de precios</h2>
                </div>

                <dl class="mt-5 space-y-2.5 text-sm">
                  <div class="flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2.5">
                    <dt class="text-neutral-200">Camiseta Aficionado</dt>
                    <dd class="font-extrabold text-white">$ 55.000</dd>
                  </div>
                  <div class="flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2.5">
                    <dt class="text-neutral-200">Jugador Manga Corta</dt>
                    <dd class="font-extrabold text-white">$ 60.000</dd>
                  </div>
                  <div class="flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2.5">
                    <dt class="text-neutral-200">Jugador Manga Larga</dt>
                    <dd class="font-extrabold text-white">$ 65.000</dd>
                  </div>
                  <div class="flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2.5">
                    <dt class="text-neutral-200">Camiseta Retro</dt>
                    <dd class="font-extrabold text-white">$ 65.000</dd>
                  </div>
                  <div class="flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2.5">
                    <dt class="text-neutral-200">Short Versión Jugador</dt>
                    <dd class="font-extrabold text-white">$ 45.000</dd>
                  </div>
                  <div class="flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2.5">
                    <dt class="text-neutral-200">Buzo de Entrenamiento</dt>
                    <dd class="font-extrabold text-white">$ 75.000</dd>
                  </div>
                  <div class="flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2.5">
                    <dt class="text-neutral-200">Camperas</dt>
                    <dd class="font-extrabold text-white">$ 80.000</dd>
                  </div>
                  <div class="flex items-center justify-between rounded-xl border border-brand-mint/30 bg-brand-mint/10 px-3.5 py-2.5">
                    <dt class="font-semibold text-brand-mint">Dorsal y/o Parche</dt>
                    <dd class="font-black text-brand-mint">+ $ 5.000</dd>
                  </div>
                </dl>
              </div>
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

          <div class="mt-6 grid gap-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10">
            <a
              routerLink="/selecciones"
              class="rounded-2xl border border-brand-mint/40 bg-brand-mint/10 px-3 py-3.5 text-center text-brand-mint transition hover:bg-brand-mint hover:text-brand-dark"
            >
              <span class="block text-xs font-extrabold uppercase tracking-wider">
                Selecciones
              </span>
              <span class="mt-1 block text-[10px] opacity-80">
                Mundial & Copas
              </span>
            </a>
            @for (liga of ligasHome; track liga.slug) {
              <a
                [routerLink]="['/clubes', liga.slug]"
                class="rounded-2xl border border-white/10 bg-brand-surface px-3 py-3.5 text-center transition hover:border-brand-mint hover:bg-brand-mint hover:text-brand-dark"
              >
                <span class="block text-xs font-extrabold uppercase tracking-wider">
                  {{ liga.titulo }}
                </span>
                <span class="mt-1 block text-[10px] opacity-75">
                  {{ liga.subtitulo }}
                </span>
              </a>
            }
          </div>
        </div>
      </div>
    </section>

    <section id="metodologia" class="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
      <div class="max-w-3xl">
        <p class="text-xs font-bold uppercase tracking-[0.22em] text-brand-teal">
          Metodología de compra y entrega
        </p>
        <h2 class="mt-2 text-3xl font-black tracking-tight text-neutral-900 sm:text-4xl">
          Comprá tranquilo, sabiendo cada paso
        </h2>
        <p class="mt-3 text-base leading-relaxed text-neutral-600">
          Tocá cada paso para ver el detalle o usá el simulador para calcular exactamente cuánto abonás de seña (70%) y cuánto al recibir.
        </p>
      </div>

      <div class="mt-10 grid gap-8 lg:grid-cols-12">
        <div class="space-y-4 lg:col-span-7">
          @for (paso of pasosMetodologia; track paso.id) {
            <button
              type="button"
              (click)="pasoActivo.set(paso.id)"
              [class]="
                pasoActivo() === paso.id
                  ? 'w-full rounded-3xl border-2 border-brand-dark bg-brand-dark p-6 text-left text-white shadow-xl transition'
                  : 'w-full rounded-3xl border border-neutral-200 bg-white p-6 text-left text-neutral-900 transition hover:border-brand-teal'
              "
            >
              <div class="flex items-start justify-between gap-4">
                <div class="flex items-center gap-3.5">
                  <span
                    [class]="
                      pasoActivo() === paso.id
                        ? 'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-mint to-brand-cyan text-sm font-black text-brand-dark'
                        : 'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-neutral-100 text-sm font-black text-neutral-700'
                    "
                  >
                    {{ paso.numero }}
                  </span>
                  <div>
                    <p
                      [class]="
                        pasoActivo() === paso.id
                          ? 'text-[11px] font-bold uppercase tracking-[0.18em] text-brand-mint'
                          : 'text-[11px] font-bold uppercase tracking-[0.18em] text-brand-teal'
                      "
                    >
                      {{ paso.subtitulo }}
                    </p>
                    <h3 class="text-lg font-black sm:text-xl">{{ paso.titulo }}</h3>
                  </div>
                </div>
                <span class="text-xs font-bold opacity-70">
                  {{ pasoActivo() === paso.id ? 'Activo' : 'Ver +' }}
                </span>
              </div>

              <p
                [class]="
                  pasoActivo() === paso.id
                    ? 'mt-4 text-sm leading-relaxed text-neutral-200'
                    : 'mt-3 text-sm leading-relaxed text-neutral-600'
                "
              >
                {{ paso.resumen }}
              </p>

              @if (pasoActivo() === paso.id) {
                <ul class="mt-4 space-y-2 border-t border-white/10 pt-4 text-xs text-neutral-300">
                  @for (punto of paso.detalles; track punto) {
                    <li class="flex items-start gap-2">
                      <span class="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-mint"></span>
                      <span>{{ punto }}</span>
                    </li>
                  }
                </ul>
              }
            </button>
          }
        </div>

        <div class="lg:col-span-5">
          <div class="sticky top-28 rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg sm:p-7">
            <p class="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-teal">
              Simulador interactivo
            </p>
            <h3 class="mt-1 text-xl font-black text-neutral-900">
              Calculá tu seña (70%) al instante
            </h3>

            <div class="mt-5 space-y-4">
              <div>
                <p class="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  1. Elegí la versión
                </p>
                <div class="mt-2 grid grid-cols-2 gap-2">
                  @for (op of opcionesSimulador; track op.label) {
                    <button
                      type="button"
                      (click)="simPrecioBase.set(op.precio); simLabel.set(op.label)"
                      [class]="
                        simLabel() === op.label
                          ? 'rounded-xl border-2 border-brand-dark bg-brand-dark px-3 py-2 text-left text-xs font-bold text-brand-mint'
                          : 'rounded-xl border border-neutral-200 bg-[#F8F8F6] px-3 py-2 text-left text-xs font-semibold text-neutral-700 hover:border-neutral-400'
                      "
                    >
                      <span class="block">{{ op.label }}</span>
                      <span class="text-[11px] opacity-80">{{ op.precio | arsCurrency }}</span>
                    </button>
                  }
                </div>
              </div>

              <div>
                <p class="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  2. Dorsal y/o Parche (+$5.000 total)
                </p>
                <div class="mt-2 flex flex-wrap gap-2">
                  <button
                    type="button"
                    (click)="simConDorsal.set(!simConDorsal())"
                    [class]="
                      simConDorsal()
                        ? 'rounded-full bg-brand-teal px-3.5 py-1.5 text-xs font-bold text-brand-dark'
                        : 'rounded-full border border-neutral-300 bg-white px-3.5 py-1.5 text-xs font-medium text-neutral-700'
                    "
                  >
                    {{ simConDorsal() ? '✓ Con dorsal' : '+ Dorsal' }}
                  </button>
                  <button
                    type="button"
                    (click)="simConParche.set(!simConParche())"
                    [class]="
                      simConParche()
                        ? 'rounded-full bg-brand-teal px-3.5 py-1.5 text-xs font-bold text-brand-dark'
                        : 'rounded-full border border-neutral-300 bg-white px-3.5 py-1.5 text-xs font-medium text-neutral-700'
                    "
                  >
                    {{ simConParche() ? '✓ Con parche' : '+ Parche' }}
                  </button>
                </div>
              </div>

              <div>
                <p class="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  3. Entrega
                </p>
                <div class="mt-2 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    (click)="simEnvioDomicilio.set(false)"
                    [class]="
                      !simEnvioDomicilio()
                        ? 'rounded-xl border-2 border-brand-dark bg-brand-dark px-3 py-2 text-left text-xs font-bold text-brand-mint'
                        : 'rounded-xl border border-neutral-200 bg-[#F8F8F6] px-3 py-2 text-left text-xs font-medium text-neutral-700'
                    "
                  >
                    Lima / Zárate / Campana
                    <span class="block text-[10px] opacity-80">$0 · Encuentro</span>
                  </button>
                  <button
                    type="button"
                    (click)="simEnvioDomicilio.set(true)"
                    [class]="
                      simEnvioDomicilio()
                        ? 'rounded-xl border-2 border-brand-dark bg-brand-dark px-3 py-2 text-left text-xs font-bold text-brand-mint'
                        : 'rounded-xl border border-neutral-200 bg-[#F8F8F6] px-3 py-2 text-left text-xs font-medium text-neutral-700'
                    "
                  >
                    Envío a domicilio
                    <span class="block text-[10px] opacity-80">$7.500 estimado</span>
                  </button>
                </div>
              </div>
            </div>

            <div class="mt-6 space-y-2 rounded-2xl bg-brand-dark p-5 text-sm text-white">
              <div class="flex justify-between text-neutral-300">
                <span>Valor de la prenda</span>
                <span>{{ simTotalPrenda() | arsCurrency }}</span>
              </div>
              <div class="flex justify-between text-neutral-300">
                <span>Seña (70%)</span>
                <span>{{ simSenia() | arsCurrency }}</span>
              </div>
              <div class="flex justify-between text-neutral-300">
                <span>Envío</span>
                <span>{{ simEnvio() > 0 ? (simEnvio() | arsCurrency) : '$ 0 (Encuentro)' }}</span>
              </div>
              <div class="flex justify-between border-t border-white/15 pt-2.5 text-base font-black text-brand-mint">
                <span>Abonás hoy para reservar</span>
                <span>{{ simTotalHoy() | arsCurrency }}</span>
              </div>
              <div class="flex justify-between text-xs text-neutral-400">
                <span>Saldo restante al recibir</span>
                <span>{{ simSaldo() | arsCurrency }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class InicioComponent {
  protected readonly pasoActivo = signal<number>(1);

  protected readonly pasosMetodologia = [
    {
      id: 1,
      numero: '01',
      subtitulo: 'Tiempos reales',
      titulo: 'Stock inmediato vs. Por encargue',
      resumen:
        'Cada camiseta indica si está en stock inmediato (3 a 4 días) o por encargue directo (10 a 15 días hábiles).',
      detalles: [
        'Stock inmediato: son las camisetas y shorts publicados en nuestro catálogo con entrega en 3 a 4 días.',
        'Por encargue: podés pedir modelos o talles especiales con una demora estimada de 10 a 15 días hábiles.',
        'En ambos casos podés sumar dorsal y/o parche por $5.000 adicionales.',
      ],
    },
    {
      id: 2,
      numero: '02',
      subtitulo: 'Reserva transparente',
      titulo: 'Seña del 70% + envío (si aplica)',
      resumen:
        'Para confirmar tu pedido abonás una seña del 70% que cubre la reserva y el traslado internacional del proveedor.',
      detalles: [
        'La seña del 70% congela el precio de tu camiseta desde el primer día.',
        'Si elegís envío a domicilio fuera de nuestra zona, el envío se suma en el pago inicial para despachar ni bien llega.',
        'El 30% restante lo abonás recién cuando coordinamos la entrega.',
      ],
    },
    {
      id: 3,
      numero: '03',
      subtitulo: 'Coordinación por WhatsApp',
      titulo: 'Encuentro sin cargo o envío a todo el país',
      resumen:
        'En Lima, Zárate y Campana coordinamos encuentro presencial con $0 de envío. Al resto del país enviamos a domicilio.',
      detalles: [
        'Armás tu pedido en la web y con un clic se genera el mensaje detallado en WhatsApp.',
        'Te confirmamos disponibilidad, datos para transferir la seña y seguimos el envío juntos hasta que la tengas puesta.',
      ],
    },
  ];

  protected readonly opcionesSimulador = [
    { label: 'Aficionado', precio: 55000 },
    { label: 'Jugador', precio: 60000 },
    { label: 'Manga Larga', precio: 65000 },
    { label: 'Retro', precio: 65000 },
    { label: 'Short', precio: 45000 },
    { label: 'Buzo Entren.', precio: 75000 },
    { label: 'Campera', precio: 80000 },
  ];

  protected readonly simLabel = signal('Jugador');
  protected readonly simPrecioBase = signal(60000);
  protected readonly simConDorsal = signal(false);
  protected readonly simConParche = signal(false);
  protected readonly simEnvioDomicilio = signal(false);

  protected readonly simTotalPrenda = computed(
    () =>
      this.simPrecioBase() +
      (this.simConDorsal() || this.simConParche() ? 5000 : 0)
  );
  protected readonly simSenia = computed(() => Math.round(this.simTotalPrenda() * 0.7));
  protected readonly simEnvio = computed(() => (this.simEnvioDomicilio() ? 7500 : 0));
  protected readonly simTotalHoy = computed(() => this.simSenia() + this.simEnvio());
  protected readonly simSaldo = computed(() => this.simTotalPrenda() - this.simSenia());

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

  protected readonly ligasHome = [
    { slug: 'liga-argentina', titulo: 'Liga Arg.', subtitulo: 'Argentina' },
    { slug: 'brasileirao', titulo: 'Brasileirão', subtitulo: 'Brasil' },
    { slug: 'premier-league', titulo: 'Premier', subtitulo: 'Inglaterra' },
    { slug: 'laliga', titulo: 'LaLiga', subtitulo: 'España' },
    { slug: 'serie-a', titulo: 'Serie A', subtitulo: 'Italia' },
    { slug: 'bundesliga', titulo: 'Bundesliga', subtitulo: 'Alemania' },
    { slug: 'ligue-1', titulo: 'Ligue 1', subtitulo: 'Francia' },
    { slug: 'icons', titulo: 'ICONS', subtitulo: 'Edición especial' },
    { slug: 'otras-ligas', titulo: 'Otras', subtitulo: 'Europa' },
  ];
}
