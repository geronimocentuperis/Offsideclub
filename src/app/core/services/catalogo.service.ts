import { Injectable, signal } from '@angular/core';
import { ICONS_STOCK } from '../data/icons-stock';
import { PRODUCTOS_ENCARGUE_DESTACADOS } from '../data/productos.mock';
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

function construirIndice(lista: Producto[]): Map<string, string> {
  return new Map<string, string>(
    lista.map((p) => [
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
}

@Injectable({ providedIn: 'root' })
export class CatalogoService {
  private readonly baseInicial: Producto[] = [
    ...ICONS_STOCK,
    ...PRODUCTOS_ENCARGUE_DESTACADOS,
  ];

  readonly productos = signal<Producto[]>(this.baseInicial);
  readonly cargando = signal<boolean>(true);
  readonly errorCarga = signal<boolean>(false);
  private indiceBusqueda = construirIndice(this.baseInicial);

  constructor() {
    this.cargarStockInmediato();
  }

  reintentarCarga(): void {
    if (this.cargando()) return;
    this.cargando.set(true);
    this.errorCarga.set(false);
    this.cargarStockInmediato();
  }

  private async cargarStockInmediato(): Promise<void> {
    try {
      const { STOCK_INMEDIATO_CSV } = await import('../data/stock-inmediato');
      const completos: Producto[] = [
        ...ICONS_STOCK,
        ...STOCK_INMEDIATO_CSV,
        ...PRODUCTOS_ENCARGUE_DESTACADOS,
      ];
      this.indiceBusqueda = construirIndice(completos);
      this.productos.set(completos);
      this.errorCarga.set(false);
    } catch (err) {
      console.error('Error al cargar el catálogo de stock inmediato:', err);
      this.errorCarga.set(true);
    } finally {
      this.cargando.set(false);
    }
  }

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
