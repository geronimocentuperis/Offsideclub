import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TARIFA_ENVIO_DOMICILIO } from '../../core/services/carrito.service';
import { ArsCurrencyPipe } from '../../shared/pipes/ars-currency.pipe';

interface PreguntaFrecuente {
  pregunta: string;
  respuesta: string;
}

@Component({
  selector: 'app-como-comprar',
  standalone: true,
  imports: [RouterLink, ArsCurrencyPipe],
  template: `
    <section class="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <div class="max-w-3xl">
        <a
          routerLink="/"
          class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-teal hover:underline"
        >
          ← Volver al inicio
        </a>
        <p class="mt-4 text-xs font-bold uppercase tracking-[0.22em] text-brand-teal">
          Metodología de compra y entrega
        </p>
        <h1 class="mt-1.5 text-3xl font-black tracking-tight text-neutral-900 sm:text-4xl">
          Cómo comprar en Offside Club
        </h1>
        <p class="mt-3 text-base leading-relaxed text-neutral-600">
          Tocá cada paso para ver el detalle o usá el simulador de precios para calcular exactamente cuánto abonás de seña (70%) y cuánto al recibir.
        </p>
      </div>

      <div class="mt-10 grid gap-8 lg:grid-cols-12">
        <div class="space-y-4 lg:col-span-6">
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
                    <h2 class="text-lg font-black sm:text-xl">{{ paso.titulo }}</h2>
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

        <div class="lg:col-span-6">
          <div class="sticky top-28 rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg sm:p-7">
            <p class="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-teal">
              Lista de precios y simulador
            </p>
            <h2 class="mt-1 text-xl font-black text-neutral-900">
              Elegí la prenda y calculá tu seña (70%)
            </h2>

            <div class="mt-5 space-y-4">
              <div>
                <p class="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  1. Lista de precios por tipo de prenda
                </p>
                <div class="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  @for (op of opcionesSimulador; track op.label) {
                    <button
                      type="button"
                      (click)="seleccionarOpcionSimulador(op)"
                      [class]="
                        simLabel() === op.label
                          ? 'rounded-xl border-2 border-brand-dark bg-brand-dark px-3 py-2.5 text-left text-xs font-bold text-brand-mint'
                          : 'rounded-xl border border-neutral-200 bg-[#F8F8F6] px-3 py-2.5 text-left text-xs font-semibold text-neutral-700 hover:border-neutral-400'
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
                  2. Dorsal / Número y/o Parche (+$5.000 total)
                </p>
                @if (opcionSimuladorActiva().permiteDorsal || opcionSimuladorActiva().permiteParche) {
                  <div class="mt-2 flex flex-wrap gap-2">
                    @if (opcionSimuladorActiva().permiteDorsal) {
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
                    }
                    @if (opcionSimuladorActiva().permiteParche) {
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
                    }
                  </div>
                } @else {
                  <p class="mt-2 text-xs text-neutral-500">
                    Esta categoría se entrega lisa (sin dorsal ni parche).
                  </p>
                }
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
                    <span class="block text-[10px] opacity-80">{{ tarifaEnvio | arsCurrency }} estimado</span>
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

      <div class="mt-14 max-w-4xl">
        <p class="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-teal">
          Dudas comunes
        </p>
        <h2 class="mt-1 text-2xl font-black tracking-tight text-neutral-900">
          Preguntas frecuentes
        </h2>

        <div class="mt-5 divide-y divide-neutral-200 overflow-hidden rounded-2xl border border-neutral-200 bg-white">
          @for (item of preguntas; track item.pregunta; let i = $index) {
            <div>
              <button
                type="button"
                (click)="toggleFaq(i)"
                [attr.aria-expanded]="faqAbierta() === i"
                class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-neutral-50"
              >
                <span class="text-sm font-bold text-neutral-900">{{ item.pregunta }}</span>
                <span
                  class="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-xs font-black text-neutral-700 transition"
                >
                  {{ faqAbierta() === i ? '−' : '+' }}
                </span>
              </button>
              @if (faqAbierta() === i) {
                <p class="px-5 pb-4 text-sm leading-relaxed text-neutral-600">
                  {{ item.respuesta }}
                </p>
              }
            </div>
          }
        </div>
      </div>

      <div class="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-brand-dark p-6 text-white">
        <div>
          <p class="text-sm font-bold">¿Tenés alguna consulta o querés elegir tu camiseta?</p>
          <p class="text-xs text-neutral-300">
            Consultanos por
            <a
              href="https://www.instagram.com/offsideclub.arg/"
              target="_blank"
              rel="noopener noreferrer"
              class="font-semibold text-brand-mint underline underline-offset-2"
            >
              Instagram &#64;offsideclub.arg
            </a>
            o armá tu pedido directo desde el catálogo.
          </p>
        </div>
        <a
          routerLink="/catalogo"
          class="rounded-full bg-gradient-to-r from-brand-mint via-brand-teal to-brand-cyan px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-brand-dark transition hover:opacity-90"
        >
          Ir al catálogo
        </a>
      </div>
    </section>
  `,
})
export class ComoComprarComponent {
  protected readonly tarifaEnvio = TARIFA_ENVIO_DOMICILIO;
  protected readonly pasoActivo = signal<number>(1);
  protected readonly faqAbierta = signal<number | null>(null);

  protected readonly pasosMetodologia = [
    {
      id: 1,
      numero: '01',
      subtitulo: 'Tiempos reales',
      titulo: 'Stock inmediato vs. Por encargue',
      resumen:
        'Cada prenda indica si está en stock inmediato (entrega en la semana) o por encargue directo (10 a 15 días hábiles).',
      detalles: [
        'Stock inmediato: son las prendas publicadas en nuestro catálogo con entrega en la semana.',
        'Por encargue: podés pedir modelos o talles especiales con una demora estimada de 10 a 15 días hábiles.',
        'En camisetas actuales podés sumar dorsal personalizado y/o parche por $5.000 adicionales.',
      ],
    },
    {
      id: 2,
      numero: '02',
      subtitulo: 'Reserva transparente',
      titulo: 'Seña del 70% + envío (si aplica)',
      resumen:
        'Para confirmar tu pedido abonás una seña del 70% que cubre la reserva y el traslado del proveedor.',
      detalles: [
        'La seña del 70% congela el precio de tu prenda desde el primer día.',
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
        'Para consultas generales antes de pedir, escribinos por Instagram @offsideclub.arg.',
      ],
    },
  ];

  protected readonly opcionesSimulador = [
    { label: 'Aficionado', precio: 55000, permiteDorsal: true, permiteParche: true },
    { label: 'ICONS', precio: 55000, permiteDorsal: false, permiteParche: false },
    { label: 'Jugador', precio: 60000, permiteDorsal: true, permiteParche: true },
    { label: 'Manga Larga', precio: 65000, permiteDorsal: true, permiteParche: true },
    { label: 'Retro', precio: 65000, permiteDorsal: false, permiteParche: false },
    { label: 'Short', precio: 45000, permiteDorsal: true, permiteParche: false },
    { label: 'Buzo entrenamiento', precio: 75000, permiteDorsal: false, permiteParche: false },
    { label: 'Campera', precio: 80000, permiteDorsal: false, permiteParche: false },
  ];

  protected readonly simLabel = signal('Jugador');
  protected readonly simPrecioBase = signal(60000);
  protected readonly simConDorsal = signal(false);
  protected readonly simConParche = signal(false);
  protected readonly simEnvioDomicilio = signal(false);

  protected readonly opcionSimuladorActiva = computed(
    () => this.opcionesSimulador.find((o) => o.label === this.simLabel()) ?? this.opcionesSimulador[2]
  );

  protected readonly simTotalPrenda = computed(
    () =>
      this.simPrecioBase() +
      (this.simConDorsal() || this.simConParche() ? 5000 : 0)
  );
  protected readonly simSenia = computed(() => Math.round(this.simTotalPrenda() * 0.7));
  protected readonly simEnvio = computed(() => (this.simEnvioDomicilio() ? this.tarifaEnvio : 0));
  protected readonly simTotalHoy = computed(() => this.simSenia() + this.simEnvio());
  protected readonly simSaldo = computed(() => this.simTotalPrenda() - this.simSenia());

  protected readonly preguntas: PreguntaFrecuente[] = [
    {
      pregunta: '¿Por qué la seña es del 70%?',
      respuesta:
        'La seña cubre la reserva de la prenda y los costos de logística del proveedor desde el primer día. Además, congela el precio hasta que te la entregamos.',
    },
    {
      pregunta: '¿Qué medios de pago aceptan?',
      respuesta:
        'Trabajamos principalmente por transferencia bancaria o Mercado Pago. El saldo restante (30%) lo abonás al momento de coordinar la entrega.',
    },
    {
      pregunta: '¿Cómo sé qué talle elegir?',
      respuesta:
        'Dentro de cada producto tenés el botón "Ver guía de talles" diferenciado por versión (Aficionado, Jugador/Manga Larga, Retro y Short). Tené en cuenta que la versión Jugador tiene calce más ajustado al cuerpo.',
    },
    {
      pregunta: '¿Se pueden hacer cambios?',
      respuesta:
        'Las prendas con dorsal personalizado o parches a pedido no admiten cambio por error de talle o texto. En prendas lisas de stock inmediato, consultanos por Instagram @offsideclub.arg antes de retirar para confirmar medidas.',
    },
    {
      pregunta: '¿Cómo funcionan los envíos fuera de Lima, Zárate y Campana?',
      respuesta:
        'Enviamos a todo el país con costo estimado de $7.500 que se suma al pago inicial junto con la seña, así despachamos ni bien llega tu pedido sin demoras.',
    },
    {
      pregunta: '¿Cuándo empieza a correr el plazo de entrega?',
      respuesta:
        'Tanto en stock inmediato (entrega en la semana) como en encargues (10 a 15 días hábiles), el plazo corre desde que se acredita la seña.',
    },
  ];

  seleccionarOpcionSimulador(op: {
    label: string;
    precio: number;
    permiteDorsal: boolean;
    permiteParche: boolean;
  }): void {
    this.simLabel.set(op.label);
    this.simPrecioBase.set(op.precio);
    if (!op.permiteDorsal) this.simConDorsal.set(false);
    if (!op.permiteParche) this.simConParche.set(false);
  }

  toggleFaq(index: number): void {
    this.faqAbierta.update((actual) => (actual === index ? null : index));
  }
}
