import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { CustomerSearchService } from './customer-search.service';
import { environment } from '../../../environments/environment';

describe('CustomerSearchService', () => {
  let service: CustomerSearchService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        CustomerSearchService,
      ],
    });
    service = TestBed.inject(CustomerSearchService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should search customers by identification', async () => {
    const mockResponse = { content: [{ clientId: '1', name: 'Test' }] };

    const promise = service.searchCustomers('123');

    const req = httpMock.expectOne(`${environment.apiUrl}/clientes?page=0&pageSize=10&identification=123`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);

    const result = await promise;
    expect(result.length).toBe(1);
  });

  it('should clear results', () => {
    service.clearResults();
    expect(service.customers().length).toBe(0);
  });
});
