import { Injectable, signal } from '@angular/core';
import { ICONS_STOCK } from '../data/icons-stock';
import { PRODUCTOS_ENCARGUE_DESTACADOS } from '../data/productos.mock';
import { STOCK_INMEDIATO_CSV } from '../data/stock-inmediato';
import {
  CategoriaCamiseta,
  LigaClub,
  ModalidadVenta,
  Producto,
  Talle,
} from '../models/producto.model';

export interface FiltrosCatalogo {
  busqueda: string;
  categoria: CategoriaCamiseta | 'TODAS';
  liga: LigaClub | 'TODAS';
  equipo: string;
  modalidad: ModalidadVenta | 'TODAS';
  talle: Talle | 'TODOS';
}

@Injectable({ providedIn: 'root' })
export class CatalogoService {
  readonly productos = signal<Producto[]>([
    ...ICONS_STOCK,
    ...STOCK_INMEDIATO_CSV,
    ...PRODUCTOS_ENCARGUE_DESTACADOS,
  ]);

  obtenerPorSlug(slug: string): Producto | undefined {
    return this.productos().find((p) => p.slug === slug);
  }

  obtenerEquiposPorLiga(liga: LigaClub | 'TODAS'): string[] {
    const lista =
      liga === 'TODAS'
        ? this.productos()
        : this.productos().filter((p) => p.liga === liga);

    return Array.from(new Set(lista.map((p) => p.equipo))).sort((a, b) =>
      a.localeCompare(b, 'es')
    );
  }

  filtrar(filtros: FiltrosCatalogo): Producto[] {
    const termino = filtros.busqueda.trim().toLowerCase();

    return this.productos().filter((producto) => {
      if (filtros.categoria !== 'TODAS' && producto.categoria !== filtros.categoria) {
        return false;
      }
      if (filtros.liga !== 'TODAS' && producto.liga !== filtros.liga) {
        return false;
      }
      if (filtros.equipo !== 'TODOS' && producto.equipo !== filtros.equipo) {
        return false;
      }
      if (filtros.modalidad !== 'TODAS' && producto.modalidad !== filtros.modalidad) {
        return false;
      }
      if (filtros.talle !== 'TODOS' && !producto.tallesDisponibles.includes(filtros.talle)) {
        return false;
      }
      if (termino) {
        const coincideDorsal = producto.variantesDorsal?.some((v) =>
          v.dorsal.toLowerCase().includes(termino)
        );
        const coincide =
          producto.nombre.toLowerCase().includes(termino) ||
          producto.equipo.toLowerCase().includes(termino) ||
          producto.temporada.toLowerCase().includes(termino) ||
          Boolean(coincideDorsal);
        if (!coincide) return false;
      }
      return true;
    });
  }
}
