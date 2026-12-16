import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/inicio/inicio.component').then((m) => m.InicioComponent),
  },
  {
    path: 'catalogo',
    loadComponent: () =>
      import('./features/home/home.component').then((m) => m.HomeComponent),
    data: { titulo: 'Catálogo completo', subtitulo: 'Todas las prendas disponibles' },
  },
  {
    path: 'camisetas',
    loadComponent: () =>
      import('./features/home/home.component').then((m) => m.HomeComponent),
    data: {
      categoria: 'CAMISETAS',
      titulo: 'Camisetas',
      subtitulo: 'Selecciones y clubes actuales (Aficionado, Jugador y Manga Larga)',
    },
  },
  {
    path: 'shorts',
    loadComponent: () =>
      import('./features/home/home.component').then((m) => m.HomeComponent),
    data: {
      categoria: 'SHORTS',
      titulo: 'Shorts Versión Jugador',
      subtitulo: 'Shorts oficiales de selecciones y clubes ($45.000)',
    },
  },
  {
    path: 'entrenamiento',
    loadComponent: () =>
      import('./features/home/home.component').then((m) => m.HomeComponent),
    data: {
      categoria: 'ENTRENAMIENTO',
      titulo: 'Ropa de entrenamiento',
      subtitulo: 'Remeras de entrenamiento, buzos y rompevientos',
    },
  },
  {
    path: 'retro',
    loadComponent: () =>
      import('./features/home/home.component').then((m) => m.HomeComponent),
    data: {
      categoria: 'RETRO',
      titulo: 'Camisetas Retro',
      subtitulo: 'Ediciones históricas de colección ($65.000)',
    },
  },
  {
    path: 'selecciones',
    loadComponent: () =>
      import('./features/home/home.component').then((m) => m.HomeComponent),
    data: {
      liga: 'SELECCIONES',
      titulo: 'Selecciones',
      subtitulo: 'Mundial, Copas y selecciones nacionales',
    },
  },
  {
    path: 'clubes',
    loadComponent: () =>
      import('./features/home/home.component').then((m) => m.HomeComponent),
    data: {
      titulo: 'Clubes',
      subtitulo: 'Filtrá por Liga Argentina, Brasileirão y ligas de Europa',
    },
  },
  {
    path: 'clubes/:liga',
    loadComponent: () =>
      import('./features/home/home.component').then((m) => m.HomeComponent),
    data: {
      titulo: 'Clubes por liga',
      subtitulo: 'Filtrado por tu liga elegida',
    },
  },
  {
    path: 'camiseta/:slug',
    loadComponent: () =>
      import('./features/producto-detalle/producto-detalle.component').then(
        (m) => m.ProductoDetalleComponent
      ),
  },
  {
    path: 'como-comprar',
    loadComponent: () =>
      import('./features/como-comprar/como-comprar.component').then(
        (m) => m.ComoComprarComponent
      ),
  },
  { path: '**', redirectTo: '' },
];
