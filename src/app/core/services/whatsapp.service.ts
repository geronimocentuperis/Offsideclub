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
  // Reemplazar con tu número real en formato internacional sin "+" ni espacios (ej: 5493489123456)
  readonly NUMERO_TIENDA = '5493489000000';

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
        ? 'Hola! Quiero hacer el siguiente *PEDIDO / ENCARGUE*:'
        : 'Hola! Quiero hacer una *CONSULTA* sobre estos productos:';

    const lineasItems = data.items.map((item, idx) => {
      const etiquetaModalidad =
        item.modalidad === 'STOCK'
          ? 'Stock inmediato (3 a 4 días)'
          : `Por encargue (${item.demoraEstimada ?? '10 a 15 días hábiles'})`;

      return [
        `${idx + 1}. *${item.nombre}*${item.temporada ? ` (${item.temporada})` : ''}`,
        `   - Talle: ${item.talle}${item.version ? ` | Versión: ${item.version}` : ''}${item.dorsal ? ` | Dorsal: ${item.dorsal}` : ''}${item.parche ? ` | ${item.parche}` : ''}`,
        `   - Cant.: ${item.cantidad} | ${etiquetaModalidad}`,
        `   - Subtotal prenda: ${formatearPesos(item.precioUnitario * item.cantidad)} (Seña: ${formatearPesos(item.seniaUnitaria * item.cantidad)})`,
      ].join('\n');
    });

    const esEncuentro = data.entrega.zona !== 'ENVIO_DOMICILIO';
    const nombreZona =
      data.entrega.zona === 'LIMA'
        ? 'Lima'
        : data.entrega.zona === 'ZARATE'
          ? 'Zárate'
          : 'Campana';

    const lineasEntrega = esEncuentro
      ? ['*Entrega:* Encuentro sin cargo', `*Localidad:* ${nombreZona}`]
      : [
          '*Entrega:* Envío a domicilio (fuera de Lima / Zárate / Campana)',
          `*Destino:* ${data.entrega.localidadDestino || 'A confirmar'}${data.entrega.codigoPostal ? ` (CP ${data.entrega.codigoPostal})` : ''}`,
          data.entrega.direccion ? `*Dirección:* ${data.entrega.direccion}` : null,
          `*Costo de envío:* ${formatearPesos(data.entrega.costoEnvio)} (incluido en el pago de hoy)`,
        ].filter((linea): linea is string => Boolean(linea));

    const lineasResumen = [
      `*Total prendas:* ${formatearPesos(totalPrendas)}`,
      `*Seña de prendas:* ${formatearPesos(totalSenias)}`,
      data.entrega.costoEnvio > 0
        ? `*Envío a domicilio:* ${formatearPesos(data.entrega.costoEnvio)}`
        : '*Envío:* $0 (Encuentro)',
      `*TOTAL A TRANSFERIR HOY:* ${formatearPesos(totalHoy)}`,
      `*Saldo restante pendiente:* ${formatearPesos(totalSaldoPendiente)}`,
    ];

    const bloques = [
      encabezado,
      '',
      '*DETALLE:*',
      lineasItems.join('\n'),
      '',
      '*ENTREGA:*',
      lineasEntrega.join('\n'),
      '',
      '*RESUMEN DE VALORES:*',
      lineasResumen.join('\n'),
    ];

    if (tieneEncargue) {
      bloques.push(
        '',
        '_Nota: Entiendo que las prendas por encargue tienen tiempo estimado de demora y que el plazo corre al acreditar la seña._'
      );
    }

    if (data.notaCliente?.trim()) {
      bloques.push('', `*Comentario / Consulta:* ${data.notaCliente.trim()}`);
    }

    bloques.push('', 'Quedo atento para coordinar el pago y el comprobante.');

    return bloques.join('\n');
  }

  generarUrl(payload: CheckoutPayload, numeroTienda = this.NUMERO_TIENDA): string {
    const mensaje = this.construirMensaje(payload);
    return `https://wa.me/${numeroTienda}?text=${encodeURIComponent(mensaje)}`;
  }
}
