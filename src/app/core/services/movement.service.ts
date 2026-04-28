import { Injectable, signal, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of, combineLatest, BehaviorSubject } from 'rxjs';
import { switchMap, catchError, tap, debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { Movement, PageResponse, CreateMovementDTO } from '../models/movement.model';
import { environment } from '../../../environments/environment';
import { ErrorHandlerService } from './error-handler.service';

@Injectable({
  providedIn: 'root'
})
export class MovementService {
  private http = inject(HttpClient);
  private errorHandler = inject(ErrorHandlerService);
  private apiUrl = `${environment.apiUrl}/movimientos`;

  // Subjects para filtros
  private pageSubject = new BehaviorSubject<number>(0);
  private pageSizeSubject = new BehaviorSubject<number>(10);
  private accountNumberFilterSubject = new BehaviorSubject<string>('');
  private startDateSubject = new BehaviorSubject<string>('');
  private endDateSubject = new BehaviorSubject<string>('');

  // Signals para UI
  private movementsSignal = signal<Movement[]>([]);
  private totalPagesSignal = signal<number>(0);
  private totalElementsSignal = signal<number>(0);
  private loadingSignal = signal<boolean>(false);
  private currentPageSignal = signal<number>(0);
  private pageSizeSignal = signal<number>(10);

  readonly movements = this.movementsSignal.asReadonly();
  readonly totalPages = this.totalPagesSignal.asReadonly();
  readonly totalElements = this.totalElementsSignal.asReadonly();
  readonly loading = this.loadingSignal.asReadonly();
  readonly currentPage = this.currentPageSignal.asReadonly();
  readonly pageSize = this.pageSizeSignal.asReadonly();

  private isLoading = false;
  private subscription: any;

  private filters$ = combineLatest([
    this.accountNumberFilterSubject.pipe(debounceTime(400), distinctUntilChanged()),
    this.startDateSubject.pipe(debounceTime(400), distinctUntilChanged()),
    this.endDateSubject.pipe(debounceTime(400), distinctUntilChanged()),
    this.pageSubject.pipe(distinctUntilChanged()),
    this.pageSizeSubject.pipe(distinctUntilChanged())
  ]);

  private movements$ = this.filters$.pipe(
    tap(() => {
      if (!this.isLoading) {
        this.loadingSignal.set(true);
        this.isLoading = true;
      }
    }),
    switchMap(([accountNumber, startDate, endDate, page, pageSize]) => {
      let params = new HttpParams()
        .set('page', page.toString())
        .set('pageSize', pageSize.toString());

      if (accountNumber && accountNumber.trim() !== '') {
        params = params.set('accountNumber', accountNumber);
      }
      if (startDate && startDate.trim() !== '') {
        params = params.set('startDate', startDate);
      }
      if (endDate && endDate.trim() !== '') {
        params = params.set('endDate', endDate);
      }

      return this.http.get<PageResponse<Movement>>(this.apiUrl, { params }).pipe(
        tap(response => {
          this.movementsSignal.set(response.content);
          this.totalPagesSignal.set(response.totalPages);
          this.totalElementsSignal.set(response.totalElements);
          this.currentPageSignal.set(response.page);
          this.pageSizeSignal.set(response.pageSize);
        }),
        catchError(error => {
          this.errorHandler.handleHttpError(error);
          return of({ content: [], totalPages: 0, totalElements: 0, page: 0, pageSize: 10, hasNext: false, hasPrevious: false });
        }),
        tap(() => {
          this.loadingSignal.set(false);
          this.isLoading = false;
        })
      );
    })
  );

  constructor() {
    this.subscription = this.movements$.subscribe();
  }

  updateFilters(accountNumber: string, startDate: string, endDate: string): void {
    this.accountNumberFilterSubject.next(accountNumber);
    this.startDateSubject.next(startDate);
    this.endDateSubject.next(endDate);
    this.pageSubject.next(0);
  }

  clearFilters(): void {
    this.accountNumberFilterSubject.next('');
    this.startDateSubject.next('');
    this.endDateSubject.next('');
    this.pageSubject.next(0);
  }

  changePage(page: number): void {
    this.pageSubject.next(page);
  }

  createMovement(movement: CreateMovementDTO): Observable<Movement> {
    return this.http.post<Movement>(this.apiUrl, movement).pipe(
      tap((newMovement) => {
        this.errorHandler.showSuccess('Movimiento creado exitosamente');
        this.movementsSignal.update(current => [newMovement, ...current]);
        this.totalElementsSignal.update(total => total + 1);
        const newTotalPages = Math.ceil(this.totalElementsSignal() / this.pageSizeSignal());
        if (newTotalPages !== this.totalPagesSignal()) {
          this.totalPagesSignal.set(newTotalPages);
        }
      }),
      catchError(error => this.errorHandler.handleHttpError(error))
    );
  }

  reverseMovement(movementId: number): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/${movementId}/reversar`, {}).pipe(
      tap(() => {
        this.errorHandler.showSuccess('Movimiento reversado exitosamente');
        this.accountNumberFilterSubject.next(this.accountNumberFilterSubject.value);
        this.startDateSubject.next(this.startDateSubject.value);
        this.endDateSubject.next(this.endDateSubject.value);
        this.pageSubject.next(this.pageSubject.value);
      }),
      catchError(error => this.errorHandler.handleHttpError(error))
    );
  }

  canReverse(movement: Movement): boolean {
    return movement.movementType === 'Credito';
  }

  getReverseTooltip(movement: Movement): string {
    if (movement.movementType === 'Debito') {
      return 'No se puede reversar un débito. Solo se pueden reversar créditos (transferencias recibidas)';
    }
    return 'Reversar movimiento';
  }
}
