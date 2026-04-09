import { Routes } from "@angular/router";

export const sudamericanaRoutes: Routes = [
  
  { 
    path: '', 
    loadComponent: () => import('./sudamericana') 
  },
  { 
    path: 'create-equipo', 
    loadComponent: () => import('../../components/sudamericana/equipo-create/equipo-create').then(m => m.EquipoCreate) 
  },
  { 
    path: ':id', 
    loadComponent: () => import('../../components/sudamericana/equipo-by-id/equipo-by-id').then(m => m.EquipoById) 
  },
  { 
    path: '**', 
    redirectTo: '' 
  }
];

export default sudamericanaRoutes;