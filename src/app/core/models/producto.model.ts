export type ModalidadVenta = 'STOCK' | 'ENCARGUE';
export type CategoriaCamiseta =
  | 'CAMISETAS'
  | 'SHORTS'
  | 'ENTRENAMIENTO'
  | 'BUZOS'
  | 'CAMPERAS'
  | 'RETRO';
export type VersionCamiseta =
  | 'HINCHA'
  | 'JUGADOR'
  | 'MANGA_LARGA'
  | 'RETRO'
  | 'SHORT'
  | 'BUZO'
  | 'CAMPERA';
export type Talle = 'S' | 'M' | 'L' | 'XL' | 'XXL';

export type LigaClub =
  | 'SELECCIONES'
  | 'LIGA_ARGENTINA'
  | 'BRASILEIRAO'
  | 'PREMIER_LEAGUE'
  | 'LALIGA'
  | 'SERIE_A'
  | 'BUNDESLIGA'
  | 'LIGUE_1'
  | 'ICONS'
  | 'OTRAS_LIGAS';

export interface VarianteDorsal {
  dorsal: string;
  imagen: string;
  stockCantidad?: number;
}

export interface Producto {
  id: string;
  slug: string;
  nombre: string;
  equipo: string;
  temporada: string;
  categoria: CategoriaCamiseta;
  liga?: LigaClub;
  version: VersionCamiseta;
  modalidad: ModalidadVenta;
  demoraEstimada?: string;
  precio: number;
  porcentajeSenia: number;
  tallesDisponibles: Talle[];
  imagenes: {
    frente: string;
    espalda: string;
    detalle?: string;
  };
  variantesDorsal?: VarianteDorsal[];
  stockCantidad?: number;
  destacado?: boolean;
  descripcionCorta: string;
}
