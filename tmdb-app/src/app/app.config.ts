import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  importProvidersFrom,
} from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { apiKeyInterceptorInterceptor } from './interceptors/api-key-interceptor-interceptor';
import { languageInterceptorInterceptor } from './interceptors/language-interceptor-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([apiKeyInterceptorInterceptor, languageInterceptorInterceptor]),
    ),
    importProvidersFrom(NgbModule),
  ],
};
