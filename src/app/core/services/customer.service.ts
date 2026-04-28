import { Injectable, signal, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of, combineLatest, BehaviorSubject } from 'rxjs';
import { take, switchMap, catchError, tap, debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { Customer, PageResponse, CustomerRequestDTO } from '../models/customer.model';
import { environment } from '../../../environments/environment';
import { ErrorHandlerService } from './error-handler.service';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private http = inject(HttpClient);
  private errorHandler = inject(ErrorHandlerService);
  private apiUrl = `${environment.apiUrl}/clientes`;

  private pageSubject = new BehaviorSubject<number>(0);
  private pageSizeSubject = new BehaviorSubject<number>(5);
  private identificationFilterSubject = new BehaviorSubject<string>('');
  private nameFilterSubject = new BehaviorSubject<string>('');

  private customersSignal = signal<Customer[]>([]);
  private totalPagesSignal = signal<number>(0);
  private totalElementsSignal = signal<number>(0);
  private loadingSignal = signal<boolean>(false);
  private currentPageSignal = signal<number>(0);
  private pageSizeSignal = signal<number>(5);

  readonly customers = this.customersSignal.asReadonly();
  readonly totalPages = this.totalPagesSignal.asReadonly();
  readonly totalElements = this.totalElementsSignal.asReadonly();
  readonly loading = this.loadingSignal.asReadonly();
  readonly currentPage = this.currentPageSignal.asReadonly();
  readonly pageSize = this.pageSizeSignal.asReadonly();

  private filters$ = combineLatest([
    this.identificationFilterSubject.pipe(debounceTime(400), distinctUntilChanged()),
    this.nameFilterSubject.pipe(debounceTime(400), distinctUntilChanged()),
    this.pageSubject,
    this.pageSizeSubject
  ]);

  private customers$ = this.filters$.pipe(
    tap(() => this.loadingSignal.set(true)),
    switchMap(([identification, name, page, pageSize]) => {
      let params = new HttpParams().set('page', page.toString()).set('pageSize', pageSize.toString());
      if (identification && identification.trim() !== '') params = params.set('identification', identification);
      if (name && name.trim() !== '') params = params.set('name', name);

      return this.http.get<PageResponse<Customer>>(this.apiUrl, { params }).pipe(
        tap(response => {
          this.customersSignal.set(response.content);
          this.totalPagesSignal.set(response.totalPages);
          this.totalElementsSignal.set(response.totalElements);
          this.currentPageSignal.set(response.page);
          this.pageSizeSignal.set(response.pageSize);
        }),
        catchError(error => {
          this.errorHandler.handleHttpError(error);
          return of({ content: [], totalPages: 0, totalElements: 0, page: 0, pageSize: 5, hasNext: false, hasPrevious: false });
        }),
        tap(() => this.loadingSignal.set(false))
      );
    })
  );

  private customersSubscription: any;

  constructor() {
    this.customersSubscription = this.customers$.subscribe();
  }

  updateFilters(identification: string, name: string): void {
    this.identificationFilterSubject.next(identification);
    this.nameFilterSubject.next(name);
  }

  clearFilters(): void {
    this.identificationFilterSubject.next('');
    this.nameFilterSubject.next('');
    this.pageSubject.next(0);
  }

  changePage(page: number): void {
    this.pageSubject.next(page);
  }

  createCustomer(customer: CustomerRequestDTO): Observable<Customer> {
    return this.http.post<Customer>(this.apiUrl, customer).pipe(
      tap(() => {
        this.errorHandler.showSuccess('Cliente creado exitosamente');
        this.refresh();
      }),
      catchError(error => this.errorHandler.handleHttpError(error))
    );
  }

  updateCustomer(clientId: string, changes: any): Observable<Customer> {
    return this.http.patch<Customer>(`${this.apiUrl}/${clientId}`, changes).pipe(
      tap(() => {
        this.errorHandler.showSuccess('Cliente actualizado exitosamente');
        this.refresh();
      }),
      catchError(error => this.errorHandler.handleHttpError(error))
    );
  }

  deleteCustomer(clientId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${clientId}`).pipe(
      tap(() => {
        this.errorHandler.showSuccess('Cliente eliminado exitosamente');
        this.refresh();
      }),
      catchError(error => this.errorHandler.handleHttpError(error))
    );
  }

  private refresh(): void {
    this.customers$.pipe(take(1)).subscribe();
  }

  getStatusText(status: number): string {
    return status === 1 ? 'Activo' : 'Inactivo';
  }

  getStatusClass(status: number): string {
    return status === 1 ? 'status-active' : 'status-inactive';
  }
}
