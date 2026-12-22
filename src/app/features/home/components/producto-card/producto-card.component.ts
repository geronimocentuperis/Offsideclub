import { Component, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Producto, formatearCategoria, formatearVersion } from '../../../../core/models/producto.model';
import { BadgeModalidadComponent } from '../../../../shared/components/badge-modalidad/badge-modalidad.component';
import { ArsCurrencyPipe } from '../../../../shared/pipes/ars-currency.pipe';

@Component({
  selector: 'app-producto-card',
  standalone: true,
  imports: [RouterLink, BadgeModalidadComponent, ArsCurrencyPipe],
  template: `
    <article class="group flex flex-col overflow-hidden rounded-2xl bg-white transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <a [routerLink]="['/camiseta', producto().slug]" class="relative block aspect-square overflow-hidden bg-white p-3">
        @if (!imagenConError() && producto().imagenes.frente) {
          <img
            [src]="producto().imagenes.frente"
            [alt]="producto().nombre"
            loading="lazy"
            decoding="async"
            (error)="imagenConError.set(true)"
            class="h-full w-full object-contain transition duration-500 group-hover:scale-105"
          />
        } @else {
          <div class="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-brand-dark via-brand-surface to-neutral-900 p-6 text-center">
            <span class="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-mint">
              {{ producto().equipo }}
            </span>
            <span class="mt-2 text-lg font-black tracking-tight text-white">
              {{ producto().nombre }}
            </span>
            <span class="mt-1 text-xs text-neutral-400">Versión {{ formatearVersion(producto().version) }}</span>
          </div>
        }

        <div class="absolute left-3 top-3">
          <app-badge-modalidad
            [modalidad]="producto().modalidad"
            [demora]="producto().demoraEstimada"
          />
        </div>
      </a>

      <div class="flex flex-1 flex-col justify-between p-4">
        <div>
          <div class="flex items-center justify-between gap-2 text-[11px] uppercase tracking-wider text-neutral-500">
            <span>{{ formatearCategoria(producto().categoria) }}</span>
            <span>{{ formatearVersion(producto().version) }}</span>
          </div>
          <a
            [routerLink]="['/camiseta', producto().slug]"
            class="mt-1 block text-base font-bold tracking-tight text-neutral-900 group-hover:underline"
          >
            {{ producto().nombre }}
          </a>
          @if (producto().variantesDorsal?.length) {
            <p class="mt-1 text-[11px] font-medium text-brand-teal">
              {{ producto().variantesDorsal!.length }}
              {{ producto().categoria === 'SHORTS' ? 'números disponibles' : 'opciones de dorsal disponibles' }}
            </p>
          }
        </div>

        <div class="mt-4 flex items-end justify-between border-t border-neutral-100 pt-3">
          <div>
            <p class="text-base font-black text-neutral-900">
              {{ producto().precio | arsCurrency }}
            </p>
            <p class="text-[11px] text-neutral-500">
              Seña {{ producto().porcentajeSenia }}%:
              {{ (producto().precio * producto().porcentajeSenia) / 100 | arsCurrency }}
            </p>
          </div>
          <span class="text-[11px] font-semibold uppercase tracking-wider text-neutral-700">
            Talles {{ producto().tallesDisponibles.join(' · ') }}
          </span>
        </div>
      </div>
    </article>
  `,
})
export class ProductoCardComponent {
  readonly producto = input.required<Producto>();
  protected readonly imagenConError = signal(false);
  protected readonly formatearVersion = formatearVersion;
  protected readonly formatearCategoria = formatearCategoria;
}
