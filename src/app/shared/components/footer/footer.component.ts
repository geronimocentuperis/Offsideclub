import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="mt-20 border-t border-white/10 bg-brand-dark text-neutral-300">
      <div class="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3 sm:px-6">
        <div>
          <img
            src="assets/logo-offside-club.webp"
            alt="Offside Club"
            width="400"
            height="185"
            loading="lazy"
            decoding="async"
            class="h-12 w-auto object-contain"
          />
          <p class="mt-3 text-sm leading-relaxed text-neutral-400">
            Camisetas de fútbol seleccionadas: stock inmediato (entrega en la semana) y encargues personalizados con seña transparente.
          </p>
        </div>

        <div>
          <p class="text-xs font-bold uppercase tracking-[0.2em] text-brand-mint">Entregas</p>
          <ul class="mt-2 space-y-1.5 text-sm text-neutral-400">
            <li>Encuentros sin cargo: Lima, Zárate y Campana.</li>
            <li>Envíos a domicilio a todo el país.</li>
          </ul>
        </div>

        <div>
          <p class="text-xs font-bold uppercase tracking-[0.2em] text-brand-mint">Info</p>
          <ul class="mt-2 space-y-1.5 text-sm text-neutral-400">
            <li>
              <a routerLink="/como-comprar" class="underline-offset-4 hover:text-brand-mint hover:underline">
                Cómo comprar y señas
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/offsideclub.arg/"
                target="_blank"
                rel="noopener noreferrer"
                class="underline-offset-4 hover:text-brand-mint hover:underline"
              >
                Instagram &#64;offsideclub.arg
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {}
