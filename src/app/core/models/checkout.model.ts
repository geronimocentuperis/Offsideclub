import { ModalidadVenta, Talle, VersionCamiseta } from './producto.model';

export type ZonaEntrega = 'LIMA' | 'ZARATE' | 'CAMPANA' | 'ENVIO_DOMICILIO';
export type TipoAccionWhatsApp = 'PEDIDO' | 'CONSULTA';

export interface ItemCarrito {
  productoId: string;
  nombre: string;
  temporada: string;
  imagen: string;
  talle: Talle;
  dorsal?: string;
  parche?: string;
  version: VersionCamiseta;
  modalidad: ModalidadVenta;
  demoraEstimada?: string;
  cantidad: number;
  precioUnitario: number;
  seniaUnitaria: number;
}

export interface DatosEntrega {
  zona: ZonaEntrega;
  localidadDestino: string;
  codigoPostal: string;
  direccion: string;
  costoEnvio: number;
}

export interface CheckoutPayload {
  tipo: TipoAccionWhatsApp;
  clienteNombre?: string;
  items: ItemCarrito[];
  entrega: DatosEntrega;
  notaCliente?: string;
}
