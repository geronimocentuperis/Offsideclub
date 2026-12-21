import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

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

      <div class="mt-10 flex items-center justify-between rounded-2xl bg-brand-dark p-6 text-white">
        <div>
          <p class="text-sm font-bold">¿Listo para elegir tu camiseta?</p>
          <p class="text-xs text-neutral-300">Armá tu pedido y envialo directo por WhatsApp.</p>
        </div>
        <a
          routerLink="/"
          class="rounded-full bg-gradient-to-r from-brand-mint via-brand-teal to-brand-cyan px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-brand-dark transition hover:opacity-90"
        >
          Ir al catálogo
        </a>
      </div>
    </section>
  `,
})
export class ComoComprarComponent {}
