import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MaterialThemeGeneratorComponent } from './components/material-theme-generator/material-theme-generator.component';
import { COMPONENT_MAP } from './shared/material-components.data';

/**
 * Generates routes dynamically from component map
 * Creates routes for all Material Design components and special pages
 * @returns Array of route configurations
 */
const generateRoutes = (): Routes => {
  const routes: Routes = [
    {
      path: '',
      redirectTo: 'overview',
      pathMatch: 'full'
    },
    {
      path: 'theme-generator',
      component: MaterialThemeGeneratorComponent
    }
  ];

  // Loop through component map to create routes
  Object.keys(COMPONENT_MAP).forEach(path => {
    routes.push({
      path: path,
      component: COMPONENT_MAP[path]
    });
  });

  return routes;
};

/** Generated routes for Material Design components */
const routes: Routes = generateRoutes();

/**
 * Routing module for Material Design components section
 * Provides navigation to component demos and theme generator
 */
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MaterialRoutingModule { }
