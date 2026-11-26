import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../environments/environment';

/**
 * Añade `language=es-ES` a las peticiones de TMDB para obtener el contenido en español.
 * Si una petición ya trae su propio `language`, se respeta el que viene.
 */
export const languageInterceptorInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith(environment.tmdbBaseUrl) || req.params.has('language')) {
    return next(req);
  }

  const reqWithLanguage = req.clone({
    setParams: { language: environment.tmdbLanguage },
  });

  return next(reqWithLanguage);
};
