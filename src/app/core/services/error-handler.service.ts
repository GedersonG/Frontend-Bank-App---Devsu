import { Injectable, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';

export interface ApiError {
  details: string[] | null;
  errorCode: string;
  message: string;
  path: string;
  timestamp: string;
}

@Injectable({
  providedIn: 'root'
})
export class ErrorHandlerService {
  private errorSignal = signal<{ show: boolean; message: string; type: 'error' | 'success' }>({
    show: false,
    message: '',
    type: 'error'
  });

  readonly error = this.errorSignal.asReadonly();

  showError(message: string): void {
    this.errorSignal.set({ show: true, message, type: 'error' });
    setTimeout(() => this.hideError(), 5000);
  }

  showSuccess(message: string): void {
    this.errorSignal.set({ show: true, message, type: 'success' });
    setTimeout(() => this.hideError(), 3000);
  }

  hideError(): void {
    this.errorSignal.set({ show: false, message: '', type: 'error' });
  }

  handleHttpError(error: HttpErrorResponse): Observable<never> {
    if (error.error && error.error.message) {
      const apiError = error.error as ApiError;
      this.showError(apiError.message);
    } else {
      this.showError('Ocurrió un error inesperado. Por favor, intenta nuevamente.');
    }
    return throwError(() => error);
  }
}
