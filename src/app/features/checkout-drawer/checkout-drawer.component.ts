import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TipoAccionWhatsApp, ZonaEntrega } from '../../core/models/checkout.model';
import { formatearVersion } from '../../core/models/producto.model';
import { CarritoService, TARIFA_ENVIO_DOMICILIO } from '../../core/services/carrito.service';
import { WhatsappService } from '../../core/services/whatsapp.service';
import { ArsCurrencyPipe } from '../../shared/pipes/ars-currency.pipe';

@Component({
  selector: 'app-checkout-drawer',
  standalone: true,
  imports: [FormsModule, ArsCurrencyPipe],
  template: `
    @if (carrito.drawerAbierto()) {
      <div
        class="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-sm"
        (click)="carrito.drawerAbierto.set(false)"
      >
        <aside
          class="flex h-full w-full max-w-md flex-col bg-[#F8F8F6] shadow-2xl"
          (click)="$event.stopPropagation()"
        >
          <div class="flex items-center justify-between border-b border-neutral-200 bg-white px-5 py-4">
            <div>
              <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500">
                Checkout WhatsApp
              </p>
              <h2 class="text-lg font-black text-neutral-900">
                Tu pedido ({{ carrito.cantidadTotalItems() }})
              </h2>
            </div>
            <button
              type="button"
              (click)="carrito.drawerAbierto.set(false)"
              class="rounded-full px-3 py-1 text-sm text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
            >
              ✕
            </button>
          </div>

          <div class="flex-1 space-y-5 overflow-y-auto p-5">
            @if (carrito.items().length === 0) {
              <div class="rounded-2xl border border-dashed border-neutral-300 bg-white p-8 text-center">
                <p class="text-sm font-semibold text-neutral-800">Tu pedido está vacío.</p>
                <p class="mt-1 text-xs text-neutral-500">
                  Elegí una camiseta y su talle para calcular tu seña y entrega.
                </p>
              </div>
            } @else {
              <div class="space-y-3">
                @for (item of carrito.items(); track item.productoId + '-' + item.talle + '-' + (item.dorsal ?? '') + '-' + (item.parche ?? '')) {
                  <div class="rounded-2xl border border-neutral-200 bg-white p-4">
                    <div class="flex items-start gap-3">
                      <div class="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-neutral-200 bg-white p-1">
                        @if (item.imagen) {
                          <img
                            [src]="item.imagen"
                            [alt]="item.nombre"
                            loading="lazy"
                            decoding="async"
                            width="64"
                            height="64"
                            class="h-full w-full object-contain"
                          />
                        } @else {
                          <div class="flex h-full w-full items-center justify-center rounded-lg bg-brand-dark text-[9px] font-bold uppercase text-brand-mint">
                            Sin foto
                          </div>
                        }
                      </div>

                      <div class="min-w-0 flex-1">
                        <div class="flex items-start justify-between gap-2">
                          <p class="text-sm font-bold leading-snug text-neutral-900">{{ item.nombre }}</p>
                          <button
                            type="button"
                            (click)="carrito.quitarItem(item.productoId, item.talle, item.dorsal, item.parche)"
                            class="shrink-0 text-xs text-neutral-400 hover:text-red-600"
                          >
                            Quitar
                          </button>
                        </div>
                        <p class="mt-0.5 text-xs text-neutral-500">
                          Talle {{ item.talle }} · {{ formatearVersion(item.version) }} ·
                          {{ item.modalidad === 'STOCK' ? 'Stock' : 'Encargue' }}
                          @if (item.dorsal) { · Dorsal: {{ item.dorsal }} }
                          @if (item.parche) { · {{ item.parche }} }
                        </p>
                        <div class="mt-2.5 flex items-center justify-between gap-2">
                          <p class="text-xs text-neutral-600">
                            {{ item.precioUnitario * item.cantidad | arsCurrency }}
                            <span class="text-neutral-400">|</span>
                            Seña 70%: <strong>{{ item.seniaUnitaria * item.cantidad | arsCurrency }}</strong>
                          </p>
                          <div class="flex shrink-0 items-center gap-1.5">
                            <button
                              type="button"
                              aria-label="Restar cantidad"
                              (click)="carrito.actualizarCantidad(item.productoId, item.talle, -1, item.dorsal, item.parche)"
                              class="h-7 w-7 rounded-full border border-neutral-300 text-xs font-bold hover:border-neutral-900"
                            >
                              -
                            </button>
                            <span class="min-w-[20px] text-center text-xs font-bold">{{ item.cantidad }}</span>
                            <button
                              type="button"
                              aria-label="Sumar cantidad"
                              (click)="carrito.actualizarCantidad(item.productoId, item.talle, 1, item.dorsal, item.parche)"
                              class="h-7 w-7 rounded-full border border-neutral-300 text-xs font-bold hover:border-neutral-900"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                }
              </div>

              <div class="rounded-2xl border border-neutral-200 bg-white p-4">
                <p class="text-xs font-bold uppercase tracking-[0.16em] text-neutral-900">
                  Zona de entrega
                </p>

                <div class="mt-3 grid grid-cols-2 gap-2">
                  @for (z of zonas; track z.valor) {
                    <button
                      type="button"
                      (click)="seleccionarZona(z.valor)"
                      [class]="
                        carrito.entrega().zona === z.valor
                          ? 'rounded-xl border-2 border-brand-dark bg-brand-dark px-3 py-2 text-left text-xs font-semibold text-brand-mint'
                          : 'rounded-xl border border-neutral-200 bg-white px-3 py-2 text-left text-xs font-medium text-neutral-700 hover:border-neutral-400'
                      "
                    >
                      <span class="block">{{ z.etiqueta }}</span>
                      <span class="block text-[10px] opacity-80">{{ z.subtitulo }}</span>
                    </button>
                  }
                </div>

                @if (carrito.entrega().zona === 'ENVIO_DOMICILIO') {
                  <div class="mt-4 space-y-2.5 border-t border-neutral-100 pt-3">
                    <input
                      type="text"
                      [ngModel]="carrito.entrega().localidadDestino"
                      (ngModelChange)="actualizarDestino($event, carrito.entrega().codigoPostal, carrito.entrega().direccion)"
                      placeholder="Localidad / Provincia (ej: CABA, Palermo)"
                      class="w-full rounded-xl border border-neutral-300 px-3 py-2 text-xs focus:border-neutral-900 focus:outline-none"
                    />
                    <div class="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        [ngModel]="carrito.entrega().codigoPostal"
                        (ngModelChange)="actualizarDestino(carrito.entrega().localidadDestino, $event, carrito.entrega().direccion)"
                        placeholder="Código Postal"
                        class="w-full rounded-xl border border-neutral-300 px-3 py-2 text-xs focus:border-neutral-900 focus:outline-none"
                      />
                      <input
                        type="text"
                        [ngModel]="carrito.entrega().direccion"
                        (ngModelChange)="actualizarDestino(carrito.entrega().localidadDestino, carrito.entrega().codigoPostal, $event)"
                        placeholder="Dirección (opcional)"
                        class="w-full rounded-xl border border-neutral-300 px-3 py-2 text-xs focus:border-neutral-900 focus:outline-none"
                      />
                    </div>
                  </div>
                }
              </div>

              <div class="rounded-2xl border border-neutral-200 bg-white p-4">
                <label class="block text-xs font-bold uppercase tracking-[0.16em] text-neutral-900">
                  Nota o consulta (opcional)
                </label>
                <textarea
                  rows="2"
                  [ngModel]="notaCliente()"
                  (ngModelChange)="notaCliente.set($event)"
                  placeholder="Ej: ¿Tenés disponibilidad de talle L? / Horario para coordinar..."
                  class="mt-2 w-full rounded-xl border border-neutral-300 p-2.5 text-xs focus:border-neutral-900 focus:outline-none"
                ></textarea>
              </div>
            }
          </div>

          @if (carrito.items().length > 0) {
            <div class="border-t border-neutral-200 bg-white p-5">
              <div class="space-y-1.5 text-xs">
                <div class="flex justify-between text-neutral-600">
                  <span>Total prendas</span>
                  <span>{{ carrito.subtotalPrendas() | arsCurrency }}</span>
                </div>
                <div class="flex justify-between text-neutral-600">
                  <span>Seña de prendas</span>
                  <span>{{ carrito.totalSenias() | arsCurrency }}</span>
                </div>
                <div class="flex justify-between text-neutral-600">
                  <span>Envío</span>
                  <span>
                    {{ carrito.entrega().costoEnvio > 0 ? (carrito.entrega().costoEnvio | arsCurrency) : '$ 0 (Encuentro)' }}
                  </span>
                </div>
                <div class="flex justify-between border-t border-neutral-100 pt-2 text-sm font-black text-neutral-900">
                  <span>A transferir hoy</span>
                  <span>{{ carrito.totalHoy() | arsCurrency }}</span>
                </div>
                <div class="flex justify-between text-neutral-500">
                  <span>Saldo restante al entregar</span>
                  <span>{{ carrito.saldoRestante() | arsCurrency }}</span>
                </div>
              </div>

              @if (carrito.tieneProductosPorEncargue()) {
                <p class="mt-3 rounded-xl bg-amber-50 p-2.5 text-[11px] text-amber-900">
                  Incluye prendas por encargue: el plazo estimado corre al acreditar la seña.
                </p>
              }

              <div class="mt-4 space-y-2.5">
                <button
                  type="button"
                  (click)="abrirWhatsApp('PEDIDO')"
                  class="w-full rounded-full bg-gradient-to-r from-brand-mint via-brand-teal to-brand-cyan px-5 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-brand-dark transition hover:opacity-90"
                >
                  Confirmar pedido por WhatsApp
                </button>
                <p class="text-center text-[11px] text-neutral-500">
                  ¿Dudas antes de pedir? Escribinos por
                  <a
                    href="https://www.instagram.com/offsideclub.arg/"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="font-semibold text-neutral-800 underline underline-offset-2 hover:text-brand-teal"
                  >
                    Instagram &#64;offsideclub.arg
                  </a>
                </p>
              </div>
            </div>
          }
        </aside>
      </div>
    }
  `,
})
export class CheckoutDrawerComponent {
  protected readonly carrito = inject(CarritoService);
  private readonly whatsapp = inject(WhatsappService);
  protected readonly formatearVersion = formatearVersion;

  protected readonly notaCliente = signal('');

  protected readonly zonas: { valor: ZonaEntrega; etiqueta: string; subtitulo: string }[] = [
    { valor: 'LIMA', etiqueta: 'Lima', subtitulo: '$0 · Encuentro' },
    { valor: 'ZARATE', etiqueta: 'Zárate', subtitulo: '$0 · Encuentro' },
    { valor: 'CAMPANA', etiqueta: 'Campana', subtitulo: '$0 · Encuentro' },
    {
      valor: 'ENVIO_DOMICILIO',
      etiqueta: 'Envío a domicilio',
      subtitulo: `$${TARIFA_ENVIO_DOMICILIO.toLocaleString('es-AR')} estimado`,
    },
  ];

  seleccionarZona(zona: ZonaEntrega): void {
    this.carrito.actualizarZonaEntrega(zona);
  }

  actualizarDestino(localidad: string, cp: string, direccion: string): void {
    this.carrito.actualizarDatosDestino(localidad, cp, direccion);
  }

  abrirWhatsApp(tipo: TipoAccionWhatsApp): void {
    const url = this.whatsapp.generarUrl({
      tipo,
      items: this.carrito.items(),
      entrega: this.carrito.entrega(),
      notaCliente: this.notaCliente(),
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
