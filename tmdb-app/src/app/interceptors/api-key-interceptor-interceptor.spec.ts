import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { apiKeyInterceptorInterceptor } from './api-key-interceptor-interceptor';
import { environment } from '../../environments/environment';

describe('apiKeyInterceptorInterceptor', () => {
  let http: HttpClient;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([apiKeyInterceptorInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('añade api_key a las peticiones de TMDB', () => {
    http.get(`${environment.tmdbBaseUrl}/movie/popular`).subscribe();
    const req = httpMock.expectOne((r) => r.url.startsWith(environment.tmdbBaseUrl));
    expect(req.request.params.get('api_key')).toBe(environment.tmdbApiKey);
    req.flush({});
  });

  it('no toca peticiones a otros dominios', () => {
    http.get('https://example.com/data').subscribe();
    const req = httpMock.expectOne('https://example.com/data');
    expect(req.request.params.has('api_key')).toBe(false);
    req.flush({});
  });
});
