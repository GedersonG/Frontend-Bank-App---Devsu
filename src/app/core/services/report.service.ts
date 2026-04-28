import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, map, Observable } from 'rxjs';
import { ReportResponse, PdfResponse, ReportRequest } from '../models/report.model';
import { environment } from '../../../environments/environment';
import { ErrorHandlerService } from './error-handler.service';

@Injectable({
  providedIn: 'root'
})
export class ReportService {
  private http = inject(HttpClient);
  private errorHandler = inject(ErrorHandlerService);
  private apiUrl = `${environment.apiUrl}/reportes`;

  getJsonReport(request: ReportRequest): Observable<ReportResponse> {
    let params = new HttpParams()
      .set('clientId', request.clientId)
      .set('startDate', request.startDate)
      .set('endDate', request.endDate);

    return this.http.get<ReportResponse>(this.apiUrl, { params });
  }

  getPdfReport(request: ReportRequest): Observable<PdfResponse> {
    let params = new HttpParams()
      .set('clientId', request.clientId)
      .set('startDate', request.startDate)
      .set('endDate', request.endDate);

    return this.http.get(`${this.apiUrl}/pdf`, {
      params,
      responseType: 'json'  // Asegurar que espera JSON
    }).pipe(
      map((response: any) => response as PdfResponse),
      catchError(error => this.errorHandler.handleHttpError(error))
    );
  }
}
