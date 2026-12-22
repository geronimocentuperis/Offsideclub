import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface PreguntaFrecuente {
  pregunta: string;
  respuesta: string;
}

@Component({
  selector: 'app-como-comprar',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <p class="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
        Metodología de venta
      </p>
      <h1 class="mt-2 text-3xl font-black tracking-tight text-neutral-900 sm:text-4xl">
        Cómo comprar en Offside Club
      </h1>
      <p class="mt-3 text-sm leading-relaxed text-neutral-600">
        Trabajamos con prendas en stock y encargues a pedido para ofrecerte más modelos y talles con total transparencia en plazos y valores.
      </p>

      <div class="mt-10 grid gap-6 md:grid-cols-3">
        <div class="rounded-2xl border border-neutral-200 bg-white p-6">
          <span class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-dark text-xs font-bold text-brand-mint">
            1
          </span>
          <h2 class="mt-4 text-base font-bold text-neutral-900">Stock vs. Encargue</h2>
          <p class="mt-2 text-sm leading-relaxed text-neutral-600">
            Las camisetas en <strong>Stock inmediato</strong> tienen <strong>entrega en la semana</strong>. Las <strong>Por Encargue</strong> tienen una demora estimada de 10 a 15 días hábiles desde la seña.
          </p>
        </div>

        <div class="rounded-2xl border border-neutral-200 bg-white p-6">
          <span class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-dark text-xs font-bold text-brand-teal">
            2
          </span>
          <h2 class="mt-4 text-base font-bold text-neutral-900">Seña (70%) y Envío</h2>
          <p class="mt-2 text-sm leading-relaxed text-neutral-600">
            Para reservar abonás el <strong>70% de seña</strong>. Si elegís <strong>envío a domicilio</strong>, el costo de envío se suma al pago de hoy para cubrir el despacho sin demoras.
          </p>
        </div>

        <div class="rounded-2xl border border-neutral-200 bg-white p-6">
          <span class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-dark text-xs font-bold text-brand-cyan">
            3
          </span>
          <h2 class="mt-4 text-base font-bold text-neutral-900">Entregas</h2>
          <p class="mt-2 text-sm leading-relaxed text-neutral-600">
            <strong>Lima, Zárate y Campana:</strong> encuentro presencial sin cargo ($0) y abonás el saldo al recibir. <strong>Otras localidades:</strong> envío a domicilio a todo el país.
          </p>
        </div>
      </div>

      <div class="mt-12">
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
          <p class="text-sm font-bold">¿Listo para elegir tu camiseta?</p>
          <p class="text-xs text-neutral-300">Armá tu pedido y envialo directo por WhatsApp.</p>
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
  protected readonly faqAbierta = signal<number | null>(null);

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
        'Las prendas con dorsal personalizado o parches a pedido no admiten cambio por error de talle o texto. En prendas lisas de stock inmediato, consultanos por WhatsApp antes de retirar para confirmar medidas.',
    },
    {
      pregunta: '¿Cómo funcionan los envíos fuera de Lima, Zárate y Campana?',
      respuesta:
        'Despachamos a todo el país con costo estimado de $7.500 que se suma al pago inicial junto con la seña, así despachamos ni bien llega tu pedido sin demoras.',
    },
    {
      pregunta: '¿Cuándo empieza a correr el plazo de entrega?',
      respuesta:
        'Tanto en stock inmediato (entrega en la semana) como en encargues (10 a 15 días hábiles), el plazo corre desde que se acredita el comprobante de la seña.',
    },
  ];

  toggleFaq(index: number): void {
    this.faqAbierta.update((actual) => (actual === index ? null : index));
  }
}
