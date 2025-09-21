import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';

/**
 * Bootstrap the Angular application
 * Starts the Angular Material 16 Dynamic Custom Theme application
 */
platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));
