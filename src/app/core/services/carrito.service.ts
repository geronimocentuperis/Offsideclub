import { Injectable, computed, effect, signal } from '@angular/core';
import { DatosEntrega, ItemCarrito, ZonaEntrega } from '../models/checkout.model';
import { Producto, Talle } from '../models/producto.model';

const STORAGE_ITEMS_KEY = 'offsideclub_carrito_v1';
const STORAGE_ENTREGA_KEY = 'offsideclub_entrega_v1';

const ENTREGA_DEFAULT: DatosEntrega = {
  zona: 'CAMPANA',
  localidadDestino: '',
  codigoPostal: '',
  direccion: '',
  costoEnvio: 0,
};

function leerStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

@Injectable({ providedIn: 'root' })
export class CarritoService {
  readonly TARIFA_ENVIO_DOMICILIO = 7500;

  readonly items = signal<ItemCarrito[]>(leerStorage<ItemCarrito[]>(STORAGE_ITEMS_KEY, []));
  readonly drawerAbierto = signal<boolean>(false);

  readonly entrega = signal<DatosEntrega>({
    ...ENTREGA_DEFAULT,
    ...leerStorage<Partial<DatosEntrega>>(STORAGE_ENTREGA_KEY, {}),
  });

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
