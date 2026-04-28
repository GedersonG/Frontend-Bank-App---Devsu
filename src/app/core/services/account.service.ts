import { Injectable, signal, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of, combineLatest, BehaviorSubject, throwError } from 'rxjs';
import { switchMap, catchError, tap, debounceTime, distinctUntilChanged, take } from 'rxjs/operators';
import { Account, PageResponse, CreateAccountDTO } from '../models/account.model';
import { environment } from '../../../environments/environment';
import { ErrorHandlerService } from './error-handler.service';

@Injectable({
  providedIn: 'root'
})
export class AccountService {
  private http = inject(HttpClient);
  private errorHandler = inject(ErrorHandlerService);
  private apiUrl = `${environment.apiUrl}/cuentas`;

  // Subjects para filtros reactivos
  private pageSubject = new BehaviorSubject<number>(0);
  private pageSizeSubject = new BehaviorSubject<number>(5);
  private accountNumberFilterSubject = new BehaviorSubject<string>('');
  private accountTypeFilterSubject = new BehaviorSubject<string>('');
  private customerIdentificationFilterSubject = new BehaviorSubject<string>('');

  // Signals para UI
  private accountsSignal = signal<Account[]>([]);
  private totalPagesSignal = signal<number>(0);
  private totalElementsSignal = signal<number>(0);
  private loadingSignal = signal<boolean>(false);
  private currentPageSignal = signal<number>(0);
  private pageSizeSignal = signal<number>(5);

  // Computed signals para UI reactiva
  readonly accounts = this.accountsSignal.asReadonly();
  readonly totalPages = this.totalPagesSignal.asReadonly();
  readonly totalElements = this.totalElementsSignal.asReadonly();
  readonly loading = this.loadingSignal.asReadonly();
  readonly currentPage = this.currentPageSignal.asReadonly();
  readonly pageSize = this.pageSizeSignal.asReadonly();

  // Stream combinado de filtros
  private filters$ = combineLatest([
    this.accountNumberFilterSubject.pipe(debounceTime(400), distinctUntilChanged()),
    this.accountTypeFilterSubject.pipe(debounceTime(400), distinctUntilChanged()),
    this.customerIdentificationFilterSubject.pipe(debounceTime(400), distinctUntilChanged()),
    this.pageSubject,
    this.pageSizeSubject
  ]);

  // Stream de cuentas reactivo
  private accounts$ = this.filters$.pipe(
    tap(() => this.loadingSignal.set(true)),
    switchMap(([accountNumber, accountType, customerIdentification, page, pageSize]) => {
      let params = new HttpParams()
        .set('page', page.toString())
        .set('pageSize', pageSize.toString());

      if (accountNumber && accountNumber.trim() !== '') {
        params = params.set('accountNumber', accountNumber);
      }
      if (accountType && accountType.trim() !== '') {
        params = params.set('accountType', accountType);
      }
      if (customerIdentification && customerIdentification.trim() !== '') {
        params = params.set('customerIdentification', customerIdentification);
      }

      return this.http.get<PageResponse<Account>>(this.apiUrl, { params }).pipe(
        tap(response => {
          this.accountsSignal.set(response.content);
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

  private accountsSubscription: any;

  accountTypes = [
    { value: '', label: 'Todos' },
    { value: 'Ahorro', label: 'Ahorro' },
    { value: 'Corriente', label: 'Corriente' }
  ];

  constructor() {
    this.accountsSubscription = this.accounts$.subscribe();
  }

  // Métodos públicos para modificar filtros
  updateFilters(accountNumber: string, accountType: string, customerIdentification: string): void {
    this.accountNumberFilterSubject.next(accountNumber);
    this.accountTypeFilterSubject.next(accountType);
    this.customerIdentificationFilterSubject.next(customerIdentification);
  }

  clearFilters(): void {
    this.accountNumberFilterSubject.next('');
    this.accountTypeFilterSubject.next('');
    this.customerIdentificationFilterSubject.next('');
    this.pageSubject.next(0);
  }

  changePage(page: number): void {
    this.pageSubject.next(page);
  }

  changePageSize(pageSize: number): void {
    this.pageSizeSubject.next(pageSize);
  }

  createAccount(account: CreateAccountDTO): Observable<Account> {
    return this.http.post<Account>(this.apiUrl, account).pipe(
      tap(() => {
        this.errorHandler.showSuccess('Cuenta creada exitosamente');
        this.refresh();
      }),
      catchError(error => this.errorHandler.handleHttpError(error))
    );
  }

  // Método inteligente: decide entre PATCH y PUT
  updateAccount(accountNumber: string, originalAccount: Account, updatedData: any): Observable<Account> {
    // Detectar qué campos cambiaron
    const changes: any = {};

    if (updatedData.accountType !== originalAccount.accountType) changes.accountType = updatedData.accountType;
    if (updatedData.balance !== originalAccount.balance) changes.balance = updatedData.balance;
    if (updatedData.status !== originalAccount.status) changes.status = updatedData.status;
    if (updatedData.dailyLimit !== undefined && updatedData.dailyLimit !== (originalAccount as any).dailyLimit) {
      changes.dailyLimit = updatedData.dailyLimit;
    }

    const hasChanges = Object.keys(changes).length > 0;
    if (!hasChanges) {
      this.errorHandler.showError('No se detectaron cambios');
      return throwError(() => new Error('No changes detected'));
    }

    // Si cambiaron TODOS los campos obligatorios, usar PUT
    const requiredFields = ['accountType', 'balance', 'status'];
    const changedRequiredFields = requiredFields.filter(field => changes[field] !== undefined);
    const shouldUsePut = changedRequiredFields.length === requiredFields.length;

    if (shouldUsePut) {
      // PUT: enviar todos los campos
      const putData = {
        accountType: updatedData.accountType,
        balance: updatedData.balance,
        status: updatedData.status,
        dailyLimit: updatedData.dailyLimit || 0
      };
      return this.http.put<Account>(`${this.apiUrl}/${accountNumber}`, putData).pipe(
        tap(() => {
          this.errorHandler.showSuccess('Cuenta actualizada completamente');
          this.refresh();
        }),
        catchError(error => this.errorHandler.handleHttpError(error))
      );
    } else {
      // PATCH: solo enviar los cambios
      return this.http.patch<Account>(`${this.apiUrl}/${accountNumber}`, changes).pipe(
        tap(() => {
          this.errorHandler.showSuccess('Cuenta actualizada exitosamente');
          this.refresh();
        }),
        catchError(error => this.errorHandler.handleHttpError(error))
      );
    }
  }

  // Eliminar cuenta (inactivación lógica)
  deleteAccount(accountNumber: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${accountNumber}`).pipe(
      tap(() => {
        this.errorHandler.showSuccess('Cuenta eliminada exitosamente');
        this.refresh();
      }),
      catchError(error => this.errorHandler.handleHttpError(error))
    );
  }

  private refresh(): void {
    this.accounts$.pipe(take(1)).subscribe(response => {
      if (response && response.page !== undefined) {
        this.currentPageSignal.set(response.page);
      }
    });
  }

  getStatusText(status: number): string {
    return status === 1 ? 'Activa' : 'Inactiva';
  }

  getStatusClass(status: number): string {
    return status === 1 ? 'status-active' : 'status-inactive';
  }

  formatBalance(balance: number): string {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(balance);
  }
}
