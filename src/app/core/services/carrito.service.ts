import { Injectable, computed, effect, signal } from '@angular/core';
import { DatosEntrega, ItemCarrito, ZonaEntrega } from '../models/checkout.model';
import { Producto, Talle } from '../models/producto.model';

const STORAGE_ITEMS_KEY = 'offsideclub_carrito_v1';
const STORAGE_ENTREGA_KEY = 'offsideclub_entrega_v1';
export const TARIFA_ENVIO_DOMICILIO = 7500;

const TALLES_VALIDOS = new Set<string>(['S', 'M', 'L', 'XL', 'XXL']);
const ZONAS_VALIDAS = new Set<string>(['LIMA', 'ZARATE', 'CAMPANA', 'ENVIO_DOMICILIO']);
const MODALIDADES_VALIDAS = new Set<string>(['STOCK', 'ENCARGUE']);
const VERSIONES_VALIDAS = new Set<string>([
  'HINCHA',
  'JUGADOR',
  'MANGA_LARGA',
  'RETRO',
  'SHORT',
  'BUZO',
  'CAMPERA',
]);

const ENTREGA_DEFAULT: DatosEntrega = {
  zona: 'CAMPANA',
  localidadDestino: '',
  codigoPostal: '',
  direccion: '',
  costoEnvio: 0,
};

function esNumeroValido(v: unknown, min = 0): v is number {
  return typeof v === 'number' && Number.isFinite(v) && v >= min;
}

function esItemCarritoValido(item: unknown): item is ItemCarrito {
  if (!item || typeof item !== 'object') return false;
  const x = item as Record<string, unknown>;
  return (
    typeof x['productoId'] === 'string' &&
    x['productoId'].length > 0 &&
    typeof x['nombre'] === 'string' &&
    typeof x['temporada'] === 'string' &&
    typeof x['imagen'] === 'string' &&
    typeof x['talle'] === 'string' &&
    TALLES_VALIDOS.has(x['talle']) &&
    typeof x['version'] === 'string' &&
    VERSIONES_VALIDAS.has(x['version']) &&
    typeof x['modalidad'] === 'string' &&
    MODALIDADES_VALIDAS.has(x['modalidad']) &&
    esNumeroValido(x['cantidad'], 1) &&
    esNumeroValido(x['precioUnitario'], 0) &&
    esNumeroValido(x['seniaUnitaria'], 0) &&
    (x['dorsal'] === undefined || typeof x['dorsal'] === 'string') &&
    (x['parche'] === undefined || typeof x['parche'] === 'string') &&
    (x['demoraEstimada'] === undefined || typeof x['demoraEstimada'] === 'string')
  );
}

function leerItemsStorage(): ItemCarrito[] {
  try {
    const raw = localStorage.getItem(STORAGE_ITEMS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(esItemCarritoValido);
  } catch {
    return [];
  }
}

function leerEntregaStorage(): DatosEntrega {
  try {
    const raw = localStorage.getItem(STORAGE_ENTREGA_KEY);
    if (!raw) return { ...ENTREGA_DEFAULT };
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return { ...ENTREGA_DEFAULT };
    const x = parsed as Record<string, unknown>;
    const zona: ZonaEntrega =
      typeof x['zona'] === 'string' && ZONAS_VALIDAS.has(x['zona'])
        ? (x['zona'] as ZonaEntrega)
        : ENTREGA_DEFAULT.zona;
    return {
      zona,
      localidadDestino: typeof x['localidadDestino'] === 'string' ? x['localidadDestino'] : '',
      codigoPostal: typeof x['codigoPostal'] === 'string' ? x['codigoPostal'] : '',
      direccion: typeof x['direccion'] === 'string' ? x['direccion'] : '',
      costoEnvio: zona === 'ENVIO_DOMICILIO' ? TARIFA_ENVIO_DOMICILIO : 0,
    };
  } catch {
    return { ...ENTREGA_DEFAULT };
  }
}

@Injectable({ providedIn: 'root' })
export class CarritoService {
  readonly TARIFA_ENVIO_DOMICILIO = TARIFA_ENVIO_DOMICILIO;

  readonly items = signal<ItemCarrito[]>(leerItemsStorage());
  readonly drawerAbierto = signal<boolean>(false);

  readonly entrega = signal<DatosEntrega>(leerEntregaStorage());

  constructor() {
    effect(() => {
      try {
        localStorage.setItem(STORAGE_ITEMS_KEY, JSON.stringify(this.items()));
      } catch {
        // Ignora errores de cuota o navegación privada.
      }
    });

    effect(() => {
      try {
        localStorage.setItem(STORAGE_ENTREGA_KEY, JSON.stringify(this.entrega()));
      } catch {
        // Ignora errores de cuota o navegación privada.
      }
    });
  }

  readonly cantidadTotalItems = computed(() =>
    this.items().reduce((acc, item) => acc + item.cantidad, 0)
  );

  readonly subtotalPrendas = computed(() =>
    this.items().reduce((acc, item) => acc + item.precioUnitario * item.cantidad, 0)
  );

  readonly totalSenias = computed(() =>
    this.items().reduce((acc, item) => acc + item.seniaUnitaria * item.cantidad, 0)
  );

  readonly totalHoy = computed(() => this.totalSenias() + this.entrega().costoEnvio);

  readonly saldoRestante = computed(() => this.subtotalPrendas() - this.totalSenias());

  readonly tieneProductosPorEncargue = computed(() =>
    this.items().some((item) => item.modalidad === 'ENCARGUE')
  );

  agregarProducto(
    producto: Producto,
    talle: Talle,
    opciones?: {
      dorsal?: string;
      parche?: string;
      precioUnitario?: number;
      imagenOverride?: string;
    }
  ): void {
    const dorsal = opciones?.dorsal;
    const parche = opciones?.parche;
    const precioUnitario = opciones?.precioUnitario ?? producto.precio;
    const seniaUnitaria = Math.round((precioUnitario * producto.porcentajeSenia) / 100);

    this.items.update((actuales) => {
      const idx = actuales.findIndex(
        (i) =>
          i.productoId === producto.id &&
          i.talle === talle &&
          (i.dorsal ?? '') === (dorsal ?? '') &&
          (i.parche ?? '') === (parche ?? '')
      );

      if (idx > -1) {
        const copia = [...actuales];
        copia[idx] = { ...copia[idx], cantidad: copia[idx].cantidad + 1 };
        return copia;
      }

      return [
        ...actuales,
        {
          productoId: producto.id,
          nombre: producto.nombre,
          temporada: producto.temporada,
          imagen: opciones?.imagenOverride ?? producto.imagenes.frente,
          talle,
          dorsal,
          parche,
          version: producto.version,
          modalidad: producto.modalidad,
          demoraEstimada: producto.demoraEstimada,
          cantidad: 1,
          precioUnitario,
          seniaUnitaria,
        },
      ];
    });

    this.drawerAbierto.set(true);
  }

  actualizarCantidad(
    productoId: string,
    talle: Talle,
    delta: number,
    dorsal?: string,
    parche?: string
  ): void {
    this.items.update((actuales) =>
      actuales
        .map((i) =>
          i.productoId === productoId &&
          i.talle === talle &&
          (i.dorsal ?? '') === (dorsal ?? '') &&
          (i.parche ?? '') === (parche ?? '')
            ? { ...i, cantidad: i.cantidad + delta }
            : i
        )
        .filter((i) => i.cantidad > 0)
    );
  }

  actualizarZonaEntrega(zona: ZonaEntrega): void {
    const costoEnvio = zona === 'ENVIO_DOMICILIO' ? this.TARIFA_ENVIO_DOMICILIO : 0;
    this.entrega.update((prev) => ({
      ...prev,
      zona,
      costoEnvio,
    }));
  }

  actualizarDatosDestino(localidadDestino: string, codigoPostal: string, direccion: string): void {
    this.entrega.update((prev) => ({
      ...prev,
      localidadDestino,
      codigoPostal,
      direccion,
    }));
  }

  quitarItem(productoId: string, talle: Talle, dorsal?: string, parche?: string): void {
    this.items.update((actuales) =>
      actuales.filter(
        (i) =>
          !(
            i.productoId === productoId &&
            i.talle === talle &&
            (i.dorsal ?? '') === (dorsal ?? '') &&
            (i.parche ?? '') === (parche ?? '')
          )
      )
    );
  }

  vaciarCarrito(): void {
    this.items.set([]);
  }
}
