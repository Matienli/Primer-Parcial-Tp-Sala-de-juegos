import { Routes } from '@angular/router';

import { Layout } from './components/layout/layout';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Registro } from './pages/registro/registro';
import { QuienSoy } from './pages/quien-soy/quien-soy';
import { SitioPlaceholder } from './pages/sitio-placeholder/sitio-placeholder';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', component: Home },
      { path: 'login', component: Login },
      { path: 'registro', component: Registro },
      { path: 'quien-soy', component: QuienSoy },
      {
        path: 'juegos/ahorcado',
        component: SitioPlaceholder,
        data: { title: 'Ahorcado' },
      },
      {
        path: 'juegos/mayor-o-menor',
        component: SitioPlaceholder,
        data: { title: 'Mayor o menor' },
      },
      {
        path: 'juegos/preguntados',
        component: SitioPlaceholder,
        data: { title: 'Preguntados' },
      },
      {
        path: 'juegos/sorpresa',
        component: SitioPlaceholder,
        data: { title: 'Juego sorpresa' },
      },
      {
        path: 'listados/resultados',
        component: SitioPlaceholder,
        data: { title: 'Tablero de resultados' },
      },
      {
        path: 'listados/chat-sala',
        component: SitioPlaceholder,
        data: { title: 'Chat en sala' },
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
