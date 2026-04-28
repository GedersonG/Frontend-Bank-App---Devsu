import { Injectable, signal, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { lastValueFrom } from 'rxjs';
import { Customer } from '../models/customer.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CustomerSearchService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/clientes`;

  private customersSignal = signal<Customer[]>([]);
  private loadingSignal = signal<boolean>(false);

  readonly customers = this.customersSignal.asReadonly();
  readonly loading = this.loadingSignal.asReadonly();

  async searchCustomers(identification: string): Promise<Customer[]> {
    if (!identification || identification.trim().length < 3) {
      this.customersSignal.set([]);
      return [];
    }

    this.loadingSignal.set(true);

    let params = new HttpParams()
      .set('page', '0')
      .set('pageSize', '10')
      .set('identification', identification);

    try {
      const response = await lastValueFrom(
        this.http.get<{ content: Customer[] }>(this.apiUrl, { params })
      );
      this.customersSignal.set(response.content);
      return response.content;
    } catch (error) {
      this.customersSignal.set([]);
      return [];
    } finally {
      this.loadingSignal.set(false);
    }
  }

  clearResults(): void {
    this.customersSignal.set([]);
  }
}
