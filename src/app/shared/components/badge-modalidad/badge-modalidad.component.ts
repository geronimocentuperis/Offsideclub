import { Component, input } from '@angular/core';
import { ModalidadVenta } from '../../../core/models/producto.model';

@Component({
  selector: 'app-badge-modalidad',
  standalone: true,
  template: `
    @if (modalidad() === 'STOCK') {
      <span
        class="inline-flex items-center gap-1.5 rounded-full bg-brand-dark/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-brand-mint ring-1 ring-inset ring-brand-mint/30 backdrop-blur-sm"
      >
        <span class="h-1.5 w-1.5 rounded-full bg-brand-mint"></span>
        Stock · Entrega en la semana
      </span>
    } @else {
      <span
        class="inline-flex items-center gap-1.5 rounded-full bg-brand-dark/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-brand-cyan ring-1 ring-inset ring-brand-cyan/30 backdrop-blur-sm"
      >
        <span class="h-1.5 w-1.5 rounded-full bg-brand-cyan"></span>
        Encargue @if (demora()) { · {{ demora() }} } @else { · 10 a 15 días }
      </span>
    }
  `,
})
export class BadgeModalidadComponent {
  readonly modalidad = input.required<ModalidadVenta>();
  readonly demora = input<string | undefined>(undefined);
}
