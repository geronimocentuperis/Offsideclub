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

const normalizarTexto = (valor: string): string =>
  valor
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

@Injectable({ providedIn: 'root' })
export class CatalogoService {
  readonly productos = signal<Producto[]>([
    ...ICONS_STOCK,
    ...STOCK_INMEDIATO_CSV,
    ...PRODUCTOS_ENCARGUE_DESTACADOS,
  ]);

  private readonly indiceBusqueda = new Map<string, string>(
    this.productos().map((p) => [
      p.id,
      normalizarTexto(
        [
          p.nombre,
          p.equipo,
          p.temporada,
          ...(p.variantesDorsal?.map((v) => v.dorsal) ?? []),
        ].join(' ')
      ),
    ])
  );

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
    const termino = normalizarTexto(filtros.busqueda.trim());
    const palabras = termino ? termino.split(/\s+/) : [];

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
      if (palabras.length > 0) {
        const texto = this.indiceBusqueda.get(producto.id) ?? '';
        for (const palabra of palabras) {
          if (!texto.includes(palabra)) return false;
        }
      }
      return true;
    });
  }
}
