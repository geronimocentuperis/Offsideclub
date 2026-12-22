import { Injectable } from '@angular/core';
import { CheckoutPayload } from '../models/checkout.model';
import { Producto, Talle, formatearVersion } from '../models/producto.model';

const formatearPesos = (valor: number): string =>
  new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(valor);

@Injectable({ providedIn: 'root' })
export class WhatsappService {
  readonly NUMERO_TIENDA = '5493487391400';

  construirMensaje(data: CheckoutPayload): string {
    const totalPrendas = data.items.reduce(
      (acc, item) => acc + item.precioUnitario * item.cantidad,
      0
    );
    const totalSenias = data.items.reduce(
      (acc, item) => acc + item.seniaUnitaria * item.cantidad,
      0
    );
    const totalSaldoPendiente = totalPrendas - totalSenias;
    const totalHoy = totalSenias + data.entrega.costoEnvio;

    const tieneEncargue = data.items.some((i) => i.modalidad === 'ENCARGUE');
    const encabezado =
      data.tipo === 'PEDIDO'
        ? '\u{1F44B} ¡Hola! Quiero hacer el siguiente *PEDIDO / ENCARGUE*:'
        : '\u{1F44B} ¡Hola! Quiero hacer una *CONSULTA* sobre estos productos:';

    const variosItems = data.items.length > 1;
    const lineasItems = data.items.map((item, idx) => {
      const etiquetaModalidad =
        item.modalidad === 'STOCK'
          ? 'Stock inmediato (Entrega en la semana)'
          : `Por encargue (${item.demoraEstimada ?? '10-15 días hábiles'})`;

      const extras = [
        item.dorsal ? `Dorsal: ${item.dorsal}` : null,
        item.parche ? item.parche : null,
      ]
        .filter(Boolean)
        .join(' | ');

      const prefijo = variosItems ? `${idx + 1}. ` : '';
      const mostrarTemporada =
        item.temporada && !item.nombre.toLowerCase().includes(item.temporada.toLowerCase());

      return [
        `${prefijo}*${item.nombre}*${mostrarTemporada ? ` (${item.temporada})` : ''}`,
        `• Talle: ${item.talle} | ${formatearVersion(item.version)}${extras ? ` | ${extras}` : ''}`,
        `• Cant.: ${item.cantidad} | ${etiquetaModalidad}`,
        `• Subtotal: ${formatearPesos(item.precioUnitario * item.cantidad)} (Seña 70%: ${formatearPesos(item.seniaUnitaria * item.cantidad)})`,
      ].join('\n');
    });

    const esEncuentro = data.entrega.zona !== 'ENVIO_DOMICILIO';
    const nombreZona =
      data.entrega.zona === 'LIMA'
        ? 'Lima'
        : data.entrega.zona === 'ZARATE'
          ? 'Zárate'
          : 'Campana';

    const lineaEntrega = esEncuentro
      ? `• Encuentro sin cargo en *${nombreZona}*`
      : [
          `• Envío a domicilio: *${data.entrega.localidadDestino || 'A confirmar'}*${data.entrega.codigoPostal ? ` (CP ${data.entrega.codigoPostal})` : ''}`,
          data.entrega.direccion ? `• Dirección: ${data.entrega.direccion}` : null,
        ]
          .filter((linea): linea is string => Boolean(linea))
          .join('\n');

    const envioTexto =
      data.entrega.costoEnvio > 0
        ? formatearPesos(data.entrega.costoEnvio)
        : '$0 (Encuentro)';

    const lineasResumen = [
      `• Prendas: ${formatearPesos(totalPrendas)} | Envío: ${envioTexto}`,
      `• *A transferir hoy (Seña 70%${data.entrega.costoEnvio > 0 ? ' + envío' : ''}): ${formatearPesos(totalHoy)}*`,
      `• Saldo al recibir: ${formatearPesos(totalSaldoPendiente)}`,
    ];

    const bloques = [
      encabezado,
      '',
      '\u{1F455} *DETALLE*',
      lineasItems.join('\n'),
      '',
      '\u{1F4CD} *ENTREGA*',
      lineaEntrega,
      '',
      '\u{1F4B3} *RESUMEN*',
      lineasResumen.join('\n'),
    ];

    if (tieneEncargue) {
      bloques.push(
        '',
        '\u{23F3} _Entiendo que el plazo por encargue corre desde que se acredita la seña._'
      );
    }

    if (data.notaCliente?.trim()) {
      bloques.push('', `\u{1F4AC} *Nota:* ${data.notaCliente.trim()}`);
    }

    bloques.push(
      '',
      data.tipo === 'PEDIDO'
        ? '\u{1F64F} Quedo atento para coordinar el pago y enviarte el comprobante.'
        : '\u{1F64F} ¿Me confirmás disponibilidad y tiempos estimados? ¡Gracias!'
    );

    return bloques.join('\n');
  }

  generarUrl(payload: CheckoutPayload, numeroTienda = this.NUMERO_TIENDA): string {
    const mensaje = this.construirMensaje(payload);
    return `https://api.whatsapp.com/send?phone=${numeroTienda}&text=${encodeURIComponent(mensaje)}`;
  }

  generarUrlConsultaProducto(
    producto: Producto,
    opciones?: { talle?: Talle | null; dorsal?: string; parche?: string; precioFinal?: number },
    numeroTienda = this.NUMERO_TIENDA
  ): string {
    const version = formatearVersion(producto.version);
    const extras = [
      opciones?.talle ? `Talle: ${opciones.talle}` : null,
      opciones?.dorsal ? `Dorsal: ${opciones.dorsal}` : null,
      opciones?.parche ? opciones.parche : null,
    ].filter(Boolean);
    const precio = opciones?.precioFinal ?? producto.precio;

    const lineas = [
      '\u{1F44B} ¡Hola! Quiero hacer una *CONSULTA* por esta prenda:',
      '',
      `\u{1F455} *${producto.nombre}*`,
      `• Versión: ${version} | ${producto.modalidad === 'STOCK' ? 'Stock inmediato (entrega en la semana)' : 'Por encargue'}`,
      `• Precio: ${formatearPesos(precio)}`,
      extras.length ? `• ${extras.join(' | ')}` : null,
      '',
      '¿Me confirmás disponibilidad y si tenés fotos reales?',
    ].filter((l): l is string => l !== null);

    return `https://api.whatsapp.com/send?phone=${numeroTienda}&text=${encodeURIComponent(lineas.join('\n'))}`;
  }
}
