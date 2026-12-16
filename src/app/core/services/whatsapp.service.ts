import { Injectable } from '@angular/core';
import { CheckoutPayload } from '../models/checkout.model';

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
        ? '👋 ¡Hola! Quiero hacer el siguiente *PEDIDO / ENCARGUE*:'
        : '👋 ¡Hola! Quiero hacer una *CONSULTA* sobre estos productos:';

    const lineasItems = data.items.map((item, idx) => {
      const etiquetaModalidad =
        item.modalidad === 'STOCK'
          ? 'Stock inmediato (3-4 días)'
          : `Por encargue (${item.demoraEstimada ?? '10-15 días hábiles'})`;

      const extras = [
        item.dorsal ? `Dorsal: ${item.dorsal}` : null,
        item.parche ? item.parche : null,
      ]
        .filter(Boolean)
        .join(' | ');

      return [
        `${idx + 1}. *${item.nombre}*${item.temporada ? ` (${item.temporada})` : ''}`,
        `• Talle: ${item.talle} | ${item.version}${extras ? ` | ${extras}` : ''}`,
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
      '👕 *DETALLE*',
      lineasItems.join('\n'),
      '',
      '📍 *ENTREGA*',
      lineaEntrega,
      '',
      '💳 *RESUMEN*',
      lineasResumen.join('\n'),
    ];

    if (tieneEncargue) {
      bloques.push(
        '',
        '⏳ _Entiendo que el plazo por encargue corre desde que se acredita la seña._'
      );
    }

    if (data.notaCliente?.trim()) {
      bloques.push('', `💬 *Nota:* ${data.notaCliente.trim()}`);
    }

    bloques.push('', '🙏 Quedo atento para coordinar el pago y enviarte el comprobante.');

    return bloques.join('\n');
  }

  generarUrl(payload: CheckoutPayload, numeroTienda = this.NUMERO_TIENDA): string {
    const mensaje = this.construirMensaje(payload);
    return `https://wa.me/${numeroTienda}?text=${encodeURIComponent(mensaje)}`;
  }
}
