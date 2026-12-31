import { Location } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { LigaClub, Talle, VarianteDorsal, formatearVersion } from '../../core/models/producto.model';
import { CarritoService } from '../../core/services/carrito.service';
import { CatalogoService } from '../../core/services/catalogo.service';
import { NavegacionService } from '../../core/services/navegacion.service';
import { BadgeModalidadComponent } from '../../shared/components/badge-modalidad/badge-modalidad.component';
import { GuiaTallesModalComponent } from '../../shared/components/guia-talles-modal/guia-talles-modal.component';
import { ArsCurrencyPipe } from '../../shared/pipes/ars-currency.pipe';
import { ProductoCardComponent } from '../home/components/producto-card/producto-card.component';

const ADICIONAL_PERSONALIZACION = 5000;

interface ParcheOpcion {
  nombre: string;
  imagen?: string;
}

const CLUBES_MUNDIAL_25 = new Set([
  'Real Madrid',
  'Atlético Madrid',
  'Manchester City',
  'Chelsea',
  'Bayern Múnich',
  'Borussia Dortmund',
  'PSG',
  'Inter de Milán',
  'Juventus',
  'Porto',
  'Benfica',
  'River Plate',
  'Boca Juniors',
  'Flamengo',
]);

const PARCHES_POR_LIGA: Record<LigaClub, ParcheOpcion[]> = {
  SELECCIONES: [
    { nombre: 'Parche Mundial 2026', imagen: 'assets/parches/mundial-2026.webp' },
    { nombre: 'Parche Copa América' },
    { nombre: 'Parche Eurocopa' },
    { nombre: 'Parche Eliminatorias' },
  ],
  LIGA_ARGENTINA: [
    { nombre: 'Parche Liga Profesional Argentina (LPF)', imagen: 'assets/parches/lpf.webp' },
    { nombre: 'Parche Copa Libertadores', imagen: 'assets/parches/libertadores.webp' },
  ],
  BRASILEIRAO: [
    { nombre: 'Parche Copa Libertadores', imagen: 'assets/parches/libertadores.webp' },
    { nombre: 'Parche Brasileirão Serie A' },
  ],
  PREMIER_LEAGUE: [
    { nombre: 'Parche Premier League', imagen: 'assets/parches/premier.webp' },
    { nombre: 'Parche Champions League (UCL)', imagen: 'assets/parches/ucl.webp' },
    { nombre: 'Parche Europa League' },
  ],
  LALIGA: [
    { nombre: 'Parche LaLiga Oficial', imagen: 'assets/parches/laliga.webp' },
    { nombre: 'Parche Champions League (UCL)', imagen: 'assets/parches/ucl.webp' },
    { nombre: 'Parche Europa League' },
  ],
  SERIE_A: [
    { nombre: 'Parche Serie A Enilive', imagen: 'assets/parches/serie-a.webp' },
    { nombre: 'Parche Champions League (UCL)', imagen: 'assets/parches/ucl.webp' },
    { nombre: 'Parche Europa League' },
  ],
  BUNDESLIGA: [
    { nombre: 'Parche Bundesliga', imagen: 'assets/parches/bundesliga.webp' },
    { nombre: 'Parche Champions League (UCL)', imagen: 'assets/parches/ucl.webp' },
    { nombre: 'Parche Europa League' },
  ],
  LIGUE_1: [
    { nombre: 'Parche Ligue 1' },
    { nombre: 'Parche Champions League (UCL)', imagen: 'assets/parches/ucl.webp' },
    { nombre: 'Parche Europa League' },
  ],
  ICONS: [
    { nombre: 'Parche Champions League (UCL)', imagen: 'assets/parches/ucl.webp' },
    { nombre: 'Parche de Liga Oficial' },
  ],
  OTRAS_LIGAS: [
    { nombre: 'Parche Champions League (UCL)', imagen: 'assets/parches/ucl.webp' },
    { nombre: 'Parche Europa League' },
    { nombre: 'Parche de Liga Oficial' },
  ],
};

@Component({
  selector: 'app-producto-detalle',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink,
    BadgeModalidadComponent,
    GuiaTallesModalComponent,
    ArsCurrencyPipe,
    ProductoCardComponent,
  ],
  template: `
    <div class="mx-auto max-w-6xl px-4 pb-28 pt-8 sm:px-6 lg:pb-12">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          (click)="volver()"
          class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-neutral-600 hover:text-neutral-900"
        >
          ← Volver al catálogo
        </button>

        @if (producto(); as prod) {
          <nav aria-label="Migas de pan" class="flex flex-wrap items-center gap-1.5 text-[11px] text-neutral-500">
            <a routerLink="/" class="hover:text-neutral-900 hover:underline">Inicio</a>
            <span aria-hidden="true">/</span>
            <a [routerLink]="rutaMiga().ruta" class="hover:text-neutral-900 hover:underline">
              {{ rutaMiga().label }}
            </a>
            <span aria-hidden="true">/</span>
            <span class="max-w-[200px] truncate font-semibold text-neutral-800">{{ prod.nombre }}</span>
          </nav>
        }
      </div>

      @if (producto(); as prod) {
        <div class="mt-8 grid gap-10 lg:grid-cols-12">
          <div class="lg:col-span-6">
            <div class="flex flex-col-reverse gap-3 sm:flex-row sm:items-start">
              @if (prod.variantesDorsal?.length) {
                <div class="flex gap-2.5 sm:w-20 sm:shrink-0 sm:flex-col">
                  @for (variante of prod.variantesDorsal!; track variante.dorsal) {
                    <button
                      type="button"
                      (click)="seleccionarDorsal(variante)"
                      [attr.aria-label]="'Ver ' + variante.dorsal"
                      [class]="
                        !usarDorsalCustom() && dorsalActivo()?.dorsal === variante.dorsal
                          ? 'aspect-square w-16 overflow-hidden rounded-xl border-2 border-brand-dark bg-white p-1 sm:w-full'
                          : 'aspect-square w-16 overflow-hidden rounded-xl border border-neutral-200 bg-white p-1 opacity-75 hover:opacity-100 sm:w-full'
                      "
                    >
                      <img
                        [src]="variante.imagen"
                        [alt]="prod.nombre + ' - ' + variante.dorsal"
                        loading="lazy"
                        decoding="async"
                        width="80"
                        height="80"
                        class="h-full w-full object-contain"
                      />
                    </button>
                  }
                </div>
              } @else if (galeria().length > 1) {
                <div class="flex gap-2.5 sm:w-20 sm:shrink-0 sm:flex-col">
                  @for (img of galeria(); track img.label) {
                    <button
                      type="button"
                      (click)="seleccionarImagen(img.url)"
                      [attr.aria-label]="'Ver vista ' + img.label"
                      [class]="
                        imagenActiva() === img.url
                          ? 'aspect-square w-16 overflow-hidden rounded-xl border-2 border-brand-dark bg-white p-1 sm:w-full'
                          : 'aspect-square w-16 overflow-hidden rounded-xl border border-neutral-200 bg-white p-1 opacity-75 hover:opacity-100 sm:w-full'
                      "
                    >
                      <img
                        [src]="img.url"
                        [alt]="prod.nombre + ' - ' + img.label"
                        loading="lazy"
                        decoding="async"
                        width="80"
                        height="80"
                        class="h-full w-full object-contain"
                      />
                    </button>
                  }
                </div>
              }

              <div
                class="relative aspect-square w-full flex-1 overflow-hidden rounded-2xl border border-neutral-200 bg-white p-4"
                [class.cursor-zoom-in]="!zoomActivo()"
                [class.cursor-zoom-out]="zoomActivo()"
                (click)="toggleZoom($event)"
                (mousemove)="zoomActivo() && actualizarOrigenZoom($event)"
              >
                @if (!imagenConError() && imagenActiva()) {
                  <img
                    [src]="imagenActiva()"
                    [alt]="prod.nombre"
                    fetchpriority="high"
                    decoding="async"
                    (error)="imagenConError.set(true)"
                    [style.transform-origin]="zoomOrigin()"
                    [class]="
                      zoomActivo()
                        ? 'h-full w-full scale-[2] object-contain transition-transform duration-150 ease-out'
                        : 'h-full w-full scale-100 object-contain transition-transform duration-200 ease-out'
                    "
                  />
                  <span class="pointer-events-none absolute bottom-3 right-3 rounded-full bg-brand-dark/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                    {{ zoomActivo() ? 'Clic para alejar' : 'Clic para hacer zoom' }}
                  </span>
                } @else {
                  <div class="flex h-full w-full flex-col items-center justify-center rounded-xl bg-gradient-to-br from-brand-dark via-brand-surface to-neutral-900 p-8 text-center">
                    <span class="text-xs font-bold uppercase tracking-[0.22em] text-brand-mint">
                      {{ prod.equipo }} · {{ prod.temporada }}
                    </span>
                    <span class="mt-2 text-2xl font-black text-white">{{ prod.nombre }}</span>
                    <span class="mt-2 text-xs text-neutral-400">
                      Consultá fotos reales por Instagram &#64;offsideclub.arg
                    </span>
                  </div>
                }
              </div>
            </div>
          </div>

          <div class="lg:col-span-6">
            <div class="flex flex-wrap items-center gap-3">
              <app-badge-modalidad [modalidad]="prod.modalidad" [demora]="prod.demoraEstimada" />
              <span class="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Versión {{ formatearVersion(prod.version) }} · {{ prod.temporada }}
              </span>
            </div>

            <h1 class="mt-4 text-3xl font-black tracking-tight text-neutral-900 sm:text-4xl">
              {{ prod.nombre }}
            </h1>
            <p class="mt-3 text-sm leading-relaxed text-neutral-600">
              {{ prod.descripcionCorta }}
            </p>

            <div class="mt-6 rounded-2xl border border-neutral-200 bg-white p-5">
              <div class="flex items-baseline justify-between">
                <span class="text-xs uppercase tracking-wider text-neutral-500">Precio final</span>
                <span class="text-2xl font-black text-neutral-900">{{ precioFinal() | arsCurrency }}</span>
              </div>
              @if (adicionalTotal() > 0) {
                <p class="mt-1 text-right text-[11px] text-brand-teal">
                  Base {{ prod.precio | arsCurrency }} + {{ etiquetaAdicional() }} {{ adicionalTotal() | arsCurrency }}
                </p>
              }
              <div class="mt-3 flex items-center justify-between border-t border-neutral-100 pt-3 text-sm">
                <span class="text-neutral-600">Seña para reservar ({{ prod.porcentajeSenia }}%)</span>
                <span class="font-bold text-neutral-900">{{ montoSenia() | arsCurrency }}</span>
              </div>
              <div class="mt-1.5 flex items-center justify-between text-sm">
                <span class="text-neutral-600">Saldo restante al entregar</span>
                <span class="font-medium text-neutral-700">{{ montoSaldo() | arsCurrency }}</span>
              </div>
              @if (prod.modalidad === 'ENCARGUE') {
                <p class="mt-3 rounded-xl bg-amber-50 p-3 text-xs text-amber-900">
                  Esta prenda es <strong>por encargue</strong> ({{ prod.demoraEstimada ?? '10 a 15 días hábiles' }}).
                  El plazo comienza una vez acreditada la seña.
                </p>
              }
            </div>

            @if (prod.categoria === 'SHORTS') {
              <div class="mt-6 space-y-4">
                @if (prod.variantesDorsal?.length) {
                  <div>
                    <div class="flex items-center justify-between">
                      <span class="text-xs font-bold uppercase tracking-[0.16em] text-neutral-900">
                        Elegí el número en stock (o personalizá)
                      </span>
                      @if (!usarDorsalCustom() && dorsalActivo()?.stockCantidad) {
                        <span class="text-xs text-neutral-500">
                          {{ dorsalActivo()!.stockCantidad }} en stock
                        </span>
                      }
                    </div>

                    <div class="mt-3 flex flex-wrap gap-2">
                      @for (variante of prod.variantesDorsal!; track variante.dorsal) {
                        <button
                          type="button"
                          (click)="seleccionarDorsal(variante)"
                          [class]="
                            !usarDorsalCustom() && dorsalActivo()?.dorsal === variante.dorsal
                              ? 'rounded-xl border-2 border-brand-dark bg-brand-dark px-3.5 py-2 text-xs font-bold text-brand-mint'
                              : 'rounded-xl border border-neutral-300 bg-white px-3.5 py-2 text-xs font-semibold text-neutral-800 hover:border-brand-dark'
                          "
                        >
                          {{ variante.dorsal }}
                        </button>
                      }
                      <button
                        type="button"
                        (click)="activarDorsalCustom()"
                        [class]="
                          usarDorsalCustom()
                            ? 'rounded-xl border-2 border-brand-dark bg-brand-dark px-3.5 py-2 text-xs font-bold text-brand-mint'
                            : 'rounded-xl border border-dashed border-neutral-400 bg-white px-3.5 py-2 text-xs font-semibold text-neutral-800 hover:border-brand-dark'
                        "
                      >
                        + Número personalizado (+$5.000)
                      </button>
                    </div>
                  </div>
                } @else {
                  <div class="rounded-2xl border border-neutral-200 bg-white p-4">
                    <label class="flex cursor-pointer items-center justify-between gap-3">
                      <div>
                        <span class="block text-xs font-bold uppercase tracking-wider text-neutral-900">
                          Personalizar número en el short
                        </span>
                        <span class="text-[11px] text-neutral-500">Número del 00 al 99 (+$5.000)</span>
                      </div>
                      <input
                        type="checkbox"
                        [ngModel]="usarDorsalCustom()"
                        (ngModelChange)="usarDorsalCustom.set($event)"
                        class="h-4 w-4 accent-brand-dark"
                      />
                    </label>
                  </div>
                }

                @if (usarDorsalCustom()) {
                  <div class="rounded-2xl border border-neutral-200 bg-white p-4">
                    <label for="short-dorsal-numero" class="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-neutral-700">
                      Número personalizado (00-99)
                    </label>
                    <input
                      id="short-dorsal-numero"
                      type="number"
                      min="0"
                      max="99"
                      step="1"
                      inputmode="numeric"
                      [ngModel]="dorsalNumeroCustom()"
                      (ngModelChange)="onNumeroDorsalChange($event)"
                      placeholder="Ej: 10"
                      class="w-36 rounded-xl border border-neutral-300 px-3 py-2 text-xs focus:border-brand-teal focus:outline-none"
                    />
                    @if (dorsalCustomError()) {
                      <p role="alert" class="mt-1.5 text-[11px] font-medium text-red-600">
                        {{ dorsalCustomError() }}
                      </p>
                    }
                  </div>
                }
              </div>
            }

            @if (prod.categoria === 'CAMISETAS' && prod.liga !== 'ICONS') {
              <div class="mt-6 space-y-4">
                @if (prod.variantesDorsal?.length) {
                  <div>
                    <div class="flex items-center justify-between">
                      <span class="text-xs font-bold uppercase tracking-[0.16em] text-neutral-900">
                        Dorsal disponible o personalizado (+$5.000 dorsal y/o parche)
                      </span>
                      @if (!usarDorsalCustom() && dorsalActivo()?.stockCantidad) {
                        <span class="text-xs text-neutral-500">
                          {{ dorsalActivo()!.stockCantidad }} en stock
                        </span>
                      }
                    </div>

                    <div class="mt-3 flex flex-wrap gap-2">
                      @for (variante of prod.variantesDorsal!; track variante.dorsal) {
                        <button
                          type="button"
                          (click)="seleccionarDorsal(variante)"
                          [class]="
                            !usarDorsalCustom() && dorsalActivo()?.dorsal === variante.dorsal
                              ? 'rounded-xl border-2 border-brand-dark bg-brand-dark px-3.5 py-2 text-xs font-bold text-brand-mint'
                              : 'rounded-xl border border-neutral-300 bg-white px-3.5 py-2 text-xs font-semibold text-neutral-800 hover:border-brand-dark'
                          "
                        >
                          {{ variante.dorsal }}
                        </button>
                      }
                      <button
                        type="button"
                        (click)="activarDorsalCustom()"
                        [class]="
                          usarDorsalCustom()
                            ? 'rounded-xl border-2 border-brand-dark bg-brand-dark px-3.5 py-2 text-xs font-bold text-brand-mint'
                            : 'rounded-xl border border-dashed border-neutral-400 bg-white px-3.5 py-2 text-xs font-semibold text-neutral-800 hover:border-brand-dark'
                        "
                      >
                        + Dorsal personalizado
                      </button>
                    </div>
                  </div>
                } @else {
                  <div class="rounded-2xl border border-neutral-200 bg-white p-4">
                    <label class="flex cursor-pointer items-center justify-between gap-3">
                      <div>
                        <span class="block text-xs font-bold uppercase tracking-wider text-neutral-900">
                          Agregar dorsal personalizado
                        </span>
                        <span class="text-[11px] text-neutral-500">
                          Tipografía oficial de la temporada (+$5.000 dorsal y/o parche)
                        </span>
                      </div>
                      <input
                        type="checkbox"
                        [ngModel]="usarDorsalCustom()"
                        (ngModelChange)="usarDorsalCustom.set($event)"
                        class="h-4 w-4 accent-brand-dark"
                      />
                    </label>
                  </div>
                }

                @if (usarDorsalCustom()) {
                  <div class="rounded-2xl border border-neutral-200 bg-white p-4">
                    <p class="text-[11px] font-bold uppercase tracking-wider text-neutral-700">
                      Personalizá tu dorsal
                    </p>
                    <div class="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                      <div class="sm:col-span-2">
                        <label for="dorsal-nombre" class="mb-1 block text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                          Nombre (máx. 12 letras)
                        </label>
                        <input
                          id="dorsal-nombre"
                          type="text"
                          maxlength="12"
                          [ngModel]="dorsalNombreCustom()"
                          (ngModelChange)="onNombreDorsalChange($event)"
                          placeholder="Ej: MESSI"
                          class="w-full rounded-xl border border-neutral-300 px-3 py-2 text-xs uppercase focus:border-brand-teal focus:outline-none"
                        />
                      </div>
                      <div>
                        <label for="dorsal-numero" class="mb-1 block text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                          N° (00-99)
                        </label>
                        <input
                          id="dorsal-numero"
                          type="number"
                          min="0"
                          max="99"
                          step="1"
                          inputmode="numeric"
                          [ngModel]="dorsalNumeroCustom()"
                          (ngModelChange)="onNumeroDorsalChange($event)"
                          placeholder="Ej: 10"
                          class="w-full rounded-xl border border-neutral-300 px-3 py-2 text-xs focus:border-brand-teal focus:outline-none"
                        />
                      </div>
                    </div>
                    @if (dorsalCustomError()) {
                      <p role="alert" class="mt-2 text-[11px] font-medium text-red-600">
                        {{ dorsalCustomError() }}
                      </p>
                    }
                    <p class="mt-2 text-[11px] text-neutral-500">
                      Solo letras y número entero entre 00 y 99. En prendas personalizadas no se admiten cambios por error de talle o texto.
                    </p>
                  </div>
                }

                @if (parchesDisponibles().length > 0) {
                  <div class="rounded-2xl border border-neutral-200 bg-white p-4">
                    <p class="mb-2.5 block text-xs font-bold uppercase tracking-wider text-neutral-900">
                      Parche oficial (+$5.000 único, incluye dorsal si también lo agregás)
                    </p>
                    <div class="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      <button
                        type="button"
                        (click)="parcheSeleccionado.set('')"
                        [class]="
                          parcheSeleccionado() === ''
                            ? 'flex items-center justify-center rounded-xl border-2 border-brand-dark bg-brand-dark px-3 py-2.5 text-xs font-bold text-brand-mint'
                            : 'flex items-center justify-center rounded-xl border border-neutral-200 bg-[#F8F8F6] px-3 py-2.5 text-xs font-semibold text-neutral-700 hover:border-neutral-400'
                        "
                      >
                        Sin parche
                      </button>
                      @for (p of parchesDisponibles(); track p.nombre) {
                        <button
                          type="button"
                          (click)="parcheSeleccionado.set(p.nombre)"
                          [class]="
                            parcheSeleccionado() === p.nombre
                              ? 'flex items-center gap-2 rounded-xl border-2 border-brand-dark bg-brand-dark p-2 text-left text-brand-mint'
                              : 'flex items-center gap-2 rounded-xl border border-neutral-200 bg-[#F8F8F6] p-2 text-left text-neutral-800 hover:border-neutral-400'
                          "
                        >
                          @if (p.imagen) {
                            <img
                              [src]="p.imagen"
                              [alt]="p.nombre"
                              loading="lazy"
                              decoding="async"
                              width="40"
                              height="40"
                              class="h-10 w-10 shrink-0 rounded-lg object-contain"
                            />
                          }
                          <span class="text-[11px] font-semibold leading-tight">
                            {{ p.nombre }}
                          </span>
                        </button>
                      }
                    </div>
                  </div>
                }
              </div>
            }

            <div class="mt-6">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold uppercase tracking-[0.16em] text-neutral-900">
                  Elegí tu talle
                </span>
                <button
                  type="button"
                  (click)="mostrarGuiaTalles.set(true)"
                  class="text-xs font-semibold text-brand-teal underline underline-offset-4 hover:text-brand-dark"
                >
                  {{ prod.version === 'BUZO' || prod.version === 'CAMPERA' ? 'Ver guía de talles' : 'Ver guía de talles (' + formatearVersion(prod.version) + ')' }}
                </button>
              </div>

              <div class="mt-3 flex flex-wrap gap-2.5">
                @for (talle of prod.tallesDisponibles; track talle) {
                  <button
                    type="button"
                    [attr.aria-pressed]="talleSeleccionado() === talle"
                    (click)="talleSeleccionado.set(talle)"
                    [class]="
                      talleSeleccionado() === talle
                        ? 'h-11 min-w-[52px] rounded-xl border-2 border-brand-dark bg-brand-dark px-4 text-sm font-bold text-brand-mint'
                        : 'h-11 min-w-[52px] rounded-xl border border-neutral-300 bg-white px-4 text-sm font-semibold text-neutral-800 hover:border-brand-dark'
                    "
                  >
                    {{ talle }}
                  </button>
                }
              </div>
            </div>

            <button
              type="button"
              [disabled]="!puedeAgregar()"
              (click)="agregarAlCarrito()"
              class="mt-8 w-full rounded-full bg-gradient-to-r from-brand-mint via-brand-teal to-brand-cyan px-6 py-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-dark transition hover:opacity-90 disabled:cursor-not-allowed disabled:bg-none disabled:bg-neutral-300 disabled:text-neutral-500"
            >
              @if (!talleSeleccionado()) {
                Seleccioná un talle para continuar
              } @else if (dorsalCustomError()) {
                Completá el dorsal para continuar
              } @else {
                Agregar al pedido · {{ precioFinal() | arsCurrency }}
              }
            </button>

            <p class="mt-3 text-center text-[11px] text-neutral-500">
              Encuentro $0 en Lima, Zárate y Campana · Envíos a todo el país ·
              <a
                href="https://www.instagram.com/offsideclub.arg/"
                target="_blank"
                rel="noopener noreferrer"
                class="font-semibold text-neutral-800 underline underline-offset-2 hover:text-brand-teal"
              >
                Dudas por Instagram &#64;offsideclub.arg
              </a>
            </p>
          </div>
        </div>

        <!-- Barra de compra fija en mobile -->
        <div class="fixed inset-x-0 bottom-0 z-30 border-t border-neutral-200 bg-white/95 px-4 py-3 shadow-lg backdrop-blur-md lg:hidden">
          <div class="mx-auto flex max-w-6xl items-center justify-between gap-3">
            <div>
              <p class="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                {{ talleSeleccionado() ? 'Talle ' + talleSeleccionado() : 'Elegí tu talle' }}
              </p>
              <p class="text-base font-black text-neutral-900">{{ precioFinal() | arsCurrency }}</p>
            </div>
            <button
              type="button"
              [disabled]="!puedeAgregar()"
              (click)="agregarAlCarrito()"
              class="rounded-full bg-gradient-to-r from-brand-mint via-brand-teal to-brand-cyan px-6 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-brand-dark disabled:cursor-not-allowed disabled:bg-none disabled:bg-neutral-300 disabled:text-neutral-500"
            >
              {{ !talleSeleccionado() ? 'Elegí talle' : 'Agregar al pedido' }}
            </button>
          </div>
        </div>

        @if (relacionadas().length > 0) {
          <section class="mt-16 border-t border-neutral-200 pt-12">
            <p class="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-teal">
              Seguí mirando
            </p>
            <h2 class="mt-1.5 text-2xl font-black tracking-tight text-neutral-900">
              También te puede interesar
            </h2>
            <div class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              @for (rel of relacionadas(); track rel.id) {
                <app-producto-card [producto]="rel" />
              }
            </div>
          </section>
        }
      } @else if (catalogo.cargando()) {
        <div class="mt-12 rounded-2xl border border-neutral-200 bg-white p-12 text-center">
          <p class="text-sm font-semibold text-neutral-600">Cargando prenda...</p>
        </div>
      } @else if (catalogo.errorCarga()) {
        <div class="mt-12 rounded-2xl border border-amber-200 bg-amber-50 p-12 text-center">
          <p class="text-base font-bold text-amber-900">No pudimos cargar el catálogo completo.</p>
          <p class="mt-1 text-xs text-amber-800">Revisá tu conexión e intentá nuevamente.</p>
          <button
            type="button"
            (click)="catalogo.reintentarCarga()"
            class="mt-4 rounded-full bg-brand-dark px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-brand-mint"
          >
            Reintentar
          </button>
        </div>
      } @else {
        <div class="mt-12 rounded-2xl border border-neutral-200 bg-white p-12 text-center">
          <p class="text-base font-bold text-neutral-900">No encontramos esa camiseta.</p>
          <a
            routerLink="/catalogo"
            class="mt-4 inline-block rounded-full bg-brand-dark px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-brand-mint"
          >
            Volver al catálogo
          </a>
        </div>
      }
    </div>

    @if (mostrarGuiaTalles() && producto()) {
      <app-guia-talles-modal
        [versionInicial]="producto()!.version"
        (cerrar)="mostrarGuiaTalles.set(false)"
      />
    }
  `,
})
export class ProductoDetalleComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly location = inject(Location);
  private readonly navegacion = inject(NavegacionService);
  protected readonly catalogo = inject(CatalogoService);
  private readonly carrito = inject(CarritoService);

  private readonly slug = signal(this.route.snapshot.paramMap.get('slug') ?? '');
  protected readonly producto = computed(() => this.catalogo.obtenerPorSlug(this.slug()));

  protected readonly rutaMiga = computed(() => {
    const prod = this.producto();
    if (!prod) return { ruta: ['/catalogo'], label: 'Catálogo' };
    if (prod.categoria === 'RETRO') return { ruta: ['/retro'], label: 'Retro' };
    if (prod.categoria === 'SHORTS') return { ruta: ['/shorts'], label: 'Shorts' };
    if (prod.categoria === 'BUZOS') return { ruta: ['/buzos'], label: 'Buzos' };
    if (prod.categoria === 'CAMPERAS') return { ruta: ['/camperas'], label: 'Camperas' };
    if (prod.categoria === 'ENTRENAMIENTO') return { ruta: ['/entrenamiento'], label: 'Entrenamiento' };
    if (prod.liga === 'SELECCIONES') return { ruta: ['/selecciones'], label: 'Selecciones' };
    return { ruta: ['/camisetas'], label: 'Camisetas' };
  });

  protected readonly relacionadas = computed(() => {
    const prod = this.producto();
    if (!prod) return [];
    const candidatos = this.catalogo
      .productos()
      .filter((p) => p.id !== prod.id && Boolean(p.imagenes.frente));

    const mismoEquipo = candidatos.filter((p) => p.equipo === prod.equipo);
    const mismaLigaYCat = candidatos.filter(
      (p) => p.equipo !== prod.equipo && p.liga === prod.liga && p.categoria === prod.categoria
    );
    const mismaLiga = candidatos.filter(
      (p) => p.equipo !== prod.equipo && p.liga === prod.liga && p.categoria !== prod.categoria
    );
    const mismaCat = candidatos.filter(
      (p) => p.equipo !== prod.equipo && p.liga !== prod.liga && p.categoria === prod.categoria
    );

    const ordenados = [...mismoEquipo, ...mismaLigaYCat, ...mismaLiga, ...mismaCat];
    const unicos: typeof candidatos = [];
    const vistos = new Set<string>();
    for (const item of ordenados) {
      if (!vistos.has(item.id)) {
        vistos.add(item.id);
        unicos.push(item);
      }
      if (unicos.length === 4) break;
    }
    return unicos;
  });

  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      const nuevoSlug = params.get('slug') ?? '';
      if (nuevoSlug !== this.slug()) {
        this.slug.set(nuevoSlug);
        this.talleSeleccionado.set(null);
        this.dorsalSeleccionado.set(null);
        this.usarDorsalCustom.set(false);
        this.dorsalNombreCustom.set('');
        this.dorsalNumeroCustom.set(null);
        this.parcheSeleccionado.set('');
        this.imagenPersonalizada.set(null);
        this.imagenConError.set(false);
        this.zoomActivo.set(false);
        window.scrollTo(0, 0);
      }
    });
  }

  protected readonly talleSeleccionado = signal<Talle | null>(null);
  protected readonly dorsalSeleccionado = signal<VarianteDorsal | null>(null);
  protected readonly usarDorsalCustom = signal(false);
  protected readonly dorsalNombreCustom = signal('');
  protected readonly dorsalNumeroCustom = signal<number | null>(null);
  protected readonly parcheSeleccionado = signal('');
  protected readonly mostrarGuiaTalles = signal(false);
  protected readonly imagenConError = signal(false);
  protected readonly imagenPersonalizada = signal<string | null>(null);
  protected readonly zoomActivo = signal(false);
  protected readonly zoomOrigin = signal('50% 50%');

  protected readonly formatearVersion = formatearVersion;

  protected readonly parchesDisponibles = computed(() => {
    const prod = this.producto();
    if (!prod || prod.categoria !== 'CAMISETAS' || prod.liga === 'ICONS') return [];

    const liga = prod.liga ?? 'OTRAS_LIGAS';
    const base = [...PARCHES_POR_LIGA[liga]];

    if (prod.equipo === 'Argentina') {
      return [
        { nombre: 'Final España vs Argentina 2026', imagen: 'assets/parches/espana-vs-argentina.webp' },
        { nombre: 'Inglaterra vs Argentina 2026', imagen: 'assets/parches/inglaterra-vs-argentina.webp' },
        ...base,
      ];
    }

    if (prod.equipo === 'España') {
      return [
        { nombre: 'Final España vs Argentina 2026', imagen: 'assets/parches/espana-vs-argentina.webp' },
        ...base,
      ];
    }

    if (prod.equipo === 'Inglaterra') {
      return [
        { nombre: 'Inglaterra vs Argentina 2026', imagen: 'assets/parches/inglaterra-vs-argentina.webp' },
        ...base,
      ];
    }

    if (CLUBES_MUNDIAL_25.has(prod.equipo)) {
      base.push({
        nombre: 'Mundial de Clubes 25 USA',
        imagen: 'assets/parches/mundial-clubes-25.webp',
      });
    }

    return base;
  });

  protected readonly dorsalActivo = computed(() => {
    const seleccionado = this.dorsalSeleccionado();
    if (seleccionado) return seleccionado;
    return this.producto()?.variantesDorsal?.[0] ?? null;
  });

  protected readonly galeria = computed(() => {
    const prod = this.producto();
    if (!prod) return [];
    const items = [{ label: 'Frente', url: prod.imagenes.frente }];
    if (prod.imagenes.espalda && prod.imagenes.espalda !== prod.imagenes.frente) {
      items.push({ label: 'Espalda', url: prod.imagenes.espalda });
    }
    if (prod.imagenes.detalle && prod.imagenes.detalle !== prod.imagenes.frente) {
      items.push({ label: 'Detalle', url: prod.imagenes.detalle });
    }
    return items;
  });

  protected readonly imagenActiva = computed(
    () =>
      this.imagenPersonalizada() ??
      this.dorsalActivo()?.imagen ??
      this.producto()?.imagenes.frente ??
      ''
  );

  protected readonly etiquetaAdicional = computed(() => {
    const prod = this.producto();
    const dorsal = this.dorsalActivo();
    const tieneDorsal =
      this.usarDorsalCustom() ||
      (dorsal !== null && !this.esSinDorsal(dorsal.dorsal));
    const tieneParche = Boolean(this.parcheSeleccionado());
    if (prod?.categoria === 'SHORTS') return 'Número personalizado';
    if (tieneDorsal && tieneParche) return 'Dorsal y parche';
    if (tieneDorsal) return 'Dorsal';
    return 'Parche';
  });

  protected readonly dorsalCustomValido = computed(() => {
    if (!this.usarDorsalCustom()) return true;
    const prod = this.producto();
    const nom = this.dorsalNombreCustom().trim();
    const num = this.dorsalNumeroCustom();
    const numValido = num !== null && Number.isInteger(num) && num >= 0 && num <= 99;
    if (prod?.categoria === 'SHORTS') {
      return numValido;
    }
    if (num !== null && !numValido) return false;
    return nom.length > 0 || numValido;
  });

  protected readonly dorsalCustomError = computed(() => {
    if (!this.usarDorsalCustom()) return '';
    const prod = this.producto();
    const num = this.dorsalNumeroCustom();
    if (num !== null && (!Number.isInteger(num) || num < 0 || num > 99)) {
      return 'Ingresá un número entero entre 0 y 99.';
    }
    if (!this.dorsalCustomValido()) {
      return prod?.categoria === 'SHORTS'
        ? 'Ingresá el número (00-99) para personalizar el short.'
        : 'Ingresá un nombre, un número (00-99) o desactivá la personalización.';
    }
    return '';
  });

  protected readonly puedeAgregar = computed(
    () => Boolean(this.talleSeleccionado()) && !this.dorsalCustomError()
  );

  protected readonly adicionalTotal = computed(() => {
    const dorsal = this.dorsalActivo();
    const tieneDorsal =
      (this.usarDorsalCustom() && this.dorsalCustomValido()) ||
      (dorsal !== null && !this.esSinDorsal(dorsal.dorsal));
    const tieneParche = Boolean(this.parcheSeleccionado());
    return tieneDorsal || tieneParche ? ADICIONAL_PERSONALIZACION : 0;
  });

  protected readonly precioFinal = computed(() => {
    const prod = this.producto();
    if (!prod) return 0;
    return prod.precio + this.adicionalTotal();
  });

  protected readonly montoSenia = computed(() => {
    const prod = this.producto();
    if (!prod) return 0;
    return Math.round((this.precioFinal() * prod.porcentajeSenia) / 100);
  });

  protected readonly montoSaldo = computed(() => this.precioFinal() - this.montoSenia());

  volver(): void {
    if (this.navegacion.tieneHistorialInterno()) {
      this.location.back();
    } else {
      this.router.navigate(['/catalogo']);
    }
  }

  onNombreDorsalChange(valor: string): void {
    const limpio = valor.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ ]/g, '').slice(0, 12);
    this.dorsalNombreCustom.set(limpio);
  }

  onNumeroDorsalChange(valor: number | string | null): void {
    if (valor === null || valor === '' || valor === undefined) {
      this.dorsalNumeroCustom.set(null);
      return;
    }
    const n = Number(valor);
    this.dorsalNumeroCustom.set(Number.isNaN(n) ? null : n);
  }

  esSinDorsal(nombreDorsal: string): boolean {
    const low = nombreDorsal.toLowerCase();
    return low.startsWith('sin dorsal') || low.startsWith('sin número') || low.startsWith('n° ');
  }

  seleccionarDorsal(variante: VarianteDorsal): void {
    this.zoomActivo.set(false);
    this.imagenConError.set(false);
    this.usarDorsalCustom.set(false);
    this.dorsalSeleccionado.set(variante);
    this.imagenPersonalizada.set(variante.imagen);
  }

  activarDorsalCustom(): void {
    this.zoomActivo.set(false);
    this.imagenConError.set(false);
    this.usarDorsalCustom.set(true);
    const frente = this.producto()?.imagenes.frente;
    if (frente) this.imagenPersonalizada.set(frente);
  }

  toggleZoom(event: MouseEvent): void {
    if (!this.imagenActiva() || this.imagenConError()) return;
    if (!this.zoomActivo()) {
      this.actualizarOrigenZoom(event);
      this.zoomActivo.set(true);
    } else {
      this.zoomActivo.set(false);
    }
  }

  actualizarOrigenZoom(event: MouseEvent): void {
    const el = event.currentTarget as HTMLElement | null;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    this.zoomOrigin.set(`${x.toFixed(1)}% ${y.toFixed(1)}%`);
  }

  seleccionarImagen(url: string): void {
    this.zoomActivo.set(false);
    this.imagenConError.set(false);
    this.imagenPersonalizada.set(url);
  }

  agregarAlCarrito(): void {
    const prod = this.producto();
    const talle = this.talleSeleccionado();
    if (!prod || !talle || this.dorsalCustomError()) return;

    let dorsalFinal: string | undefined;
    if (this.usarDorsalCustom()) {
      const nom = this.dorsalNombreCustom().trim().toUpperCase();
      const num = this.dorsalNumeroCustom();
      dorsalFinal = [nom, num !== null ? String(num) : ''].filter(Boolean).join(' ') || 'Personalizado';
    } else if (this.dorsalActivo()) {
      dorsalFinal = this.dorsalActivo()!.dorsal;
    }

    this.carrito.agregarProducto(prod, talle, {
      dorsal: dorsalFinal,
      parche: this.parcheSeleccionado() || undefined,
      precioUnitario: this.precioFinal(),
      imagenOverride: !this.usarDorsalCustom() ? this.dorsalActivo()?.imagen : undefined,
    });
  }
}
