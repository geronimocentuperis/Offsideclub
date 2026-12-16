import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'arsCurrency',
  standalone: true,
})
export class ArsCurrencyPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    if (value == null || Number.isNaN(value)) {
      return '$ 0';
    }
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      maximumFractionDigits: 0,
    }).format(value);
  }
}
