import { TestBed } from '@angular/core/testing';
import { ErrorHandlerService } from './error-handler.service';
import { HttpErrorResponse } from '@angular/common/http';

describe('ErrorHandlerService', () => {
  let service: ErrorHandlerService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ErrorHandlerService],
    });
    service = TestBed.inject(ErrorHandlerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should show error message', () => {
    service.showError('Test error');
    expect(service.error().show).toBe(true);
    expect(service.error().message).toBe('Test error');
    expect(service.error().type).toBe('error');
  });

  it('should show success message', () => {
    service.showSuccess('Test success');
    expect(service.error().show).toBe(true);
    expect(service.error().message).toBe('Test success');
    expect(service.error().type).toBe('success');
  });

  it('should hide error', () => {
    service.showError('Test');
    service.hideError();
    expect(service.error().show).toBe(false);
  });

  it('should handle HTTP error with API message', () => {
    const httpError = new HttpErrorResponse({
      error: { message: 'API error' },
      status: 400,
    });

    service.handleHttpError(httpError);
    expect(service.error().message).toBe('API error');
  });

  it('should handle HTTP error without API message', () => {
    const httpError = new HttpErrorResponse({
      error: {},
      status: 500,
    });

    service.handleHttpError(httpError);
    expect(service.error().message).toBe('Ocurrió un error inesperado. Por favor, intenta nuevamente.');
  });
});
