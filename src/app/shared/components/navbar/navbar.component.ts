import { Component, ElementRef, HostListener, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CarritoService } from '../../../core/services/carrito.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="sticky top-0 z-40 border-b border-white/10 bg-brand-dark/95 backdrop-blur-md">
      <div class="mx-auto flex h-24 max-w-6xl items-center justify-between px-4 sm:h-28 sm:px-6">
        <a routerLink="/" class="flex items-center">
          <img
            src="assets/logo-offside-club.png"
            alt="Offside Club"
            class="h-20 w-auto object-contain sm:h-24"
          />
        </a>

        <nav class="flex items-center gap-4 sm:gap-6">
          <a
            routerLink="/"
            routerLinkActive="text-brand-mint font-semibold"
            [routerLinkActiveOptions]="{ exact: true }"
            class="text-xs uppercase tracking-[0.16em] text-neutral-300 transition hover:text-brand-mint"
          >
            Inicio
          </a>

          <div
            class="relative"
            (mouseenter)="menuAbierto.set(true)"
            (mouseleave)="menuAbierto.set(false)"
          >
            <button
              type="button"
              (click)="toggleMenu($event)"
              class="inline-flex items-center gap-1 py-2 text-xs uppercase tracking-[0.16em] text-neutral-300 transition hover:text-brand-mint"
            >
              <span>Catálogo</span>
              <span class="text-[10px]">▾</span>
            </button>

            @if (menuAbierto()) {
              <div class="absolute right-0 top-full z-50 w-80 pt-1">
                <div class="rounded-2xl border border-white/15 bg-brand-surface p-4 shadow-2xl">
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
            routerLinkActive="text-brand-mint font-semibold"
            class="hidden text-xs uppercase tracking-[0.16em] text-neutral-300 transition hover:text-brand-mint sm:inline"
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
export class NavbarComponent {
  protected readonly carrito = inject(CarritoService);
  private readonly elementRef = inject(ElementRef);
  protected readonly menuAbierto = signal(false);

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

  toggleMenu(event: Event): void {
    event.stopPropagation();
    this.menuAbierto.update((v) => !v);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.menuAbierto.set(false);
    }
  }
}
