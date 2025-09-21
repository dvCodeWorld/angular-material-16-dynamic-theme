import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

/** Application route configuration with lazy loading */
const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'material'
  },
  {
    path: 'material',
    loadChildren: () => import('./material/material.module').then(m => m.MaterialModule)
  }
];

/**
 * Main application routing module
 * Configures root-level routes with lazy loading for Material components
 */
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
