import { Component, output } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hero-banner',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="relative overflow-hidden border-b border-white/10 bg-brand-dark text-white">
      <div
        class="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-cyan/15 blur-3xl"
      ></div>
      <div
        class="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-brand-mint/10 blur-3xl"
      ></div>

      <div class="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-16">
        <div class="lg:col-span-7">
          <span class="inline-block rounded-full border border-brand-teal/40 bg-brand-teal/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-mint">
            Lima · Zárate · Campana + Envíos
          </span>
          <h1 class="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
            Camisetas de fútbol con
            <span class="bg-gradient-to-r from-brand-mint via-brand-teal to-brand-cyan bg-clip-text text-transparent">
              identidad.
            </span>
          </h1>
          <p class="mt-4 max-w-xl text-base leading-relaxed text-neutral-300">
            Prendas seleccionadas en stock inmediato (entrega en la semana) y encargues a pedido (10 a 15 días) con seña transparente.
            Coordiná tu entrega sin cargo por encuentro o recibila en tu domicilio.
          </p>

          <div class="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              (click)="irCatalogo.emit()"
              class="rounded-full bg-gradient-to-r from-brand-mint via-brand-teal to-brand-cyan px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-dark transition hover:opacity-90"
            >
              Ver catálogo
            </button>
            <a
              routerLink="/como-comprar"
              class="rounded-full border border-white/25 bg-white/5 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:border-brand-mint hover:text-brand-mint"
            >
              Cómo comprar
            </a>
          </div>
        </div>

        <div class="lg:col-span-5">
          <div class="rounded-2xl border border-white/10 bg-brand-surface p-6">
            <div class="flex items-center justify-between border-b border-white/10 pb-4">
              <p class="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-mint">
                Modalidad clara
              </p>
              <img
                src="assets/logo-offside-club.webp"
                alt="Offside Club"
                class="h-10 w-auto object-contain"
              />
            </div>

            <div class="mt-4 space-y-4 text-sm">
              <div class="flex items-start gap-3">
                <span class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-mint"></span>
                <div>
                  <p class="font-semibold text-white">Stock inmediato · Entrega en la semana</p>
                  <p class="text-neutral-400">Listas para coordinar encuentro o despacho rápido.</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <span class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-cyan"></span>
                <div>
                  <p class="font-semibold text-white">Por encargue · 10 a 15 días hábiles</p>
                  <p class="text-neutral-400">Reservás con la seña y abonás el saldo al recibir.</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <span class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-white"></span>
                <div>
                  <p class="font-semibold text-white">Envíos sin sorpresas</p>
                  <p class="text-neutral-400">Si es envío a domicilio, se abona junto con la seña.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HeroBannerComponent {
  readonly irCatalogo = output<void>();
}
