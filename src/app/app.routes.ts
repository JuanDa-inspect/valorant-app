import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./modules/home/router/home.router').then((m) => m.routes),
  },
  {
    path: 'agentes',
    loadChildren: () => import('./modules/agents/router/agents.router').then((m) => m.routes),
  },
  {
    path: 'accesorios',
    loadChildren: () => import('./modules/buddies/router/buddies.router').then((m) => m.routes),
  },
  {
    path: 'modos-de-juego',
    loadChildren: () => import('./modules/gamemodes/router/gamemodes.router').then((m) => m.routes),
  },
  {
    path: 'mapas',
    loadChildren: () => import('./modules/maps/router/maps.router').then((m) => m.routes),
  },
  {
    path: 'armas',
    loadChildren: () => import('./modules/weapons/router/weapons.router').then((m) => m.routes),
  },
];
