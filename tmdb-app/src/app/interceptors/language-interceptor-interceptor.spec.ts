import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { languageInterceptorInterceptor } from './language-interceptor-interceptor';
import { environment } from '../../environments/environment';

describe('languageInterceptorInterceptor', () => {
  let http: HttpClient;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([languageInterceptorInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('añade language=es-ES a las peticiones de TMDB', () => {
    http.get(`${environment.tmdbBaseUrl}/movie/popular`).subscribe();
    const req = httpMock.expectOne((r) => r.url.startsWith(environment.tmdbBaseUrl));
    expect(req.request.params.get('language')).toBe('es-ES');
    req.flush({});
  });

  it('respeta un language que ya venga en la petición', () => {
    http
      .get(`${environment.tmdbBaseUrl}/movie/popular`, { params: { language: 'en-US' } })
      .subscribe();
    const req = httpMock.expectOne((r) => r.url.startsWith(environment.tmdbBaseUrl));
    expect(req.request.params.get('language')).toBe('en-US');
    req.flush({});
  });

  it('no toca peticiones a otros dominios', () => {
    http.get('https://example.com/data').subscribe();
    const req = httpMock.expectOne('https://example.com/data');
    expect(req.request.params.has('language')).toBe(false);
    req.flush({});
  });
});
