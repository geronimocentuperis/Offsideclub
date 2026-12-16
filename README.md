# Offside Club — Tienda de Camisetas de Fútbol

Aplicación web de e-commerce para **Offside Club**, desarrollada con **Angular 22** (Standalone Components + Signals) y **Tailwind CSS v3**, enfocada en la venta de camisetas de fútbol, shorts, ropa de entrenamiento y ediciones retro con cierre de pedidos directo por **WhatsApp**.

---

## Funcionalidades principales

- **Portada editorial y metodología interactiva (`/`):**
  - Lista de precios oficial visible desde el primer vistazo.
  - Explicación interactiva en 3 pasos (Stock inmediato vs. Por encargue, seña del 70% y entregas).
  - **Simulador de seña y envío** para calcular al instante el 70% de seña, adicional por personalización y costo de envío.
  - Accesos directos por **Tipo de prenda** y **Selecciones / Ligas**.
- **Catálogo con rutas dedicadas y filtros combinables (`/catalogo`, `/camisetas`, `/shorts`, `/entrenamiento`, `/retro`, `/selecciones`, `/clubes/:liga`):**
  - Filtrado por tipo de prenda, selección o liga (incluyendo **Liga Argentina**, **Brasileirão**, **Premier League**, **LaLiga**, **Serie A**, **Bundesliga**, **Ligue 1**, **Edición ICONS** y **Otras Ligas**), club normalizado, modalidad, talle y búsqueda libre.
  - Persistencia de filtros en la URL para conservar la búsqueda al volver atrás desde un producto.
  - Paginación progresiva (`24` productos por página).
- **Detalle de producto (`/camiseta/:slug`):**
  - Selector de talle y **Guía de Talles diferenciada por versión** (Aficionado, Jugador / Manga Larga, Retro y Short).
  - Personalización estilo **JerseyFut**: dorsal con nombre (máx. 12 caracteres) y número (`00` a `99`), más selector visual de parches oficiales por competición (`+$5.000` único por dorsal y/o parche).
  - Cálculo transparente de **seña (70%)** y saldo restante.
- **Checkout lateral hacia WhatsApp:**
  - Selector de entrega: encuentro presencial sin cargo (`$0`) en **Lima, Zárate o Campana**, o **envío a domicilio** a todo el país (sumado al pago inicial).
  - Generación automática de mensaje formateado para **Pedido / Encargue** o **Consulta** vía `wa.me`.

---

## Lista de precios y reglas de negocio

| Versión / Ítem | Precio | Seña (70%) |
| --- | --- | --- |
| Camiseta Aficionado (Hincha) / ICONS | `$ 55.000` | `$ 38.500` |
| Versión Jugador (Manga corta) | `$ 60.000` | `$ 42.000` |
| Versión Jugador Manga Larga | `$ 65.000` | `$ 45.500` |
| Camiseta Retro | `$ 65.000` | `$ 45.500` |
| Short Versión Jugador | `$ 45.000` | `$ 31.500` |
| Buzo de Entrenamiento | `$ 75.000` | `$ 52.500` |
| Camperas | `$ 80.000` | `$ 56.000` |
| Dorsal personalizado y/o Parche | `+ $ 5.000` (único) | — |

- **Stock inmediato:** entrega estimada de **3 a 4 días**.
- **Por encargue:** entrega estimada de **10 a 15 días hábiles** desde acreditada la seña.

---

## Estructura del proyecto

```text
src/app/
├── core/
│   ├── data/        # Catálogo stock inmediato, edición ICONS y encargues destacados
│   ├── models/      # Interfaces de Producto, LigaClub, ItemCarrito y CheckoutPayload
│   └── services/    # CatalogoService, CarritoService (Signals) y WhatsappService
├── shared/
│   ├── components/  # Navbar con menú desplegable, Footer, BadgeModalidad, GuiaTallesModal
│   └── pipes/       # ArsCurrencyPipe
└── features/
    ├── inicio/           # Portada, simulador 70% y accesos por categoría/liga
    ├── home/             # Catálogo filtrable, FiltrosBarra y ProductoCard
    ├── producto-detalle/ # Galería, talles, dorsal personalizado y parches
    ├── como-comprar/     # Guía detallada de compra y entrega
    └── checkout-drawer/  # Carrito lateral y envío a WhatsApp
```

---

## Cómo ejecutarlo localmente

```bash
# 1. Instalar dependencias
npm install

# 2. Levantar servidor de desarrollo
npx ng serve
```

Abrí `http://localhost:4200` en tu navegador.

> **Nota:** Para recibir los pedidos en tu WhatsApp real, actualizá `NUMERO_TIENDA` en `src/app/core/services/whatsapp.service.ts`.

Para compilar para producción:

```bash
npx ng build
```
