import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../environments/environment';

/**
 * Añade el parámetro `api_key` a todas las peticiones que van a la API de TMDB.
 * Las peticiones a cualquier otro dominio pasan sin tocarse, para no filtrar la clave.
 */
export const apiKeyInterceptorInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith(environment.tmdbBaseUrl)) {
    return next(req);
  }

  const reqWithApiKey = req.clone({
    setParams: { api_key: environment.tmdbApiKey },
  });

  return next(reqWithApiKey);
};
